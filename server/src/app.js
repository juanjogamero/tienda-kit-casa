import crypto from "node:crypto";
import express from "express";
import { orderFromSession } from "./orders.js";

const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

/** Límite sencillo por IP para /checkout (evita que alguien cree sesiones en bucle). */
function rateLimit({ max, windowMs }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const list = (hits.get(req.ip) ?? []).filter((t) => now - t < windowMs);
    list.push(now);
    hits.set(req.ip, list);
    if (hits.size > 10_000) hits.clear();
    if (list.length > max) return res.status(429).send("Demasiados intentos. Espera un minuto.");
    next();
  };
}

export function createApp({ stripe, config, packs, store, notifier, log = console }) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", "loopback"); // detrás de Nginx en el mismo VPS

  app.get("/health", (_req, res) => res.json({ ok: true }));

  /**
   * 1) La web envía el formulario con el pack elegido.
   *    El precio SIEMPRE sale de packs.json en el servidor, nunca del navegador.
   */
  app.post("/checkout", rateLimit({ max: 10, windowMs: 60_000 }), express.urlencoded({ extended: false, limit: "2kb" }), async (req, res) => {
    const pack = packs.get(String(req.body?.pack ?? ""));
    if (!pack) return res.status(400).send("Pack no válido.");
    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        locale: "es",
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: "eur",
              unit_amount: pack.amount,
              product_data: { name: `${config.brand} · ${pack.name}`, description: pack.detail },
            },
          },
        ],
        shipping_address_collection: { allowed_countries: ["ES"] },
        phone_number_collection: { enabled: true },
        custom_text: {
          shipping_address: { message: "Solo enviamos a la España peninsular (no Baleares, Canarias, Ceuta ni Melilla)." },
        },
        metadata: { pack: pack.id },
        success_url: `${config.siteUrl}/gracias/?pedido={CHECKOUT_SESSION_ID}`,
        cancel_url: `${config.siteUrl}/#comprar`,
      });
      res.redirect(303, session.url);
    } catch (err) {
      log.error("Error creando la sesión de Stripe:", err.message);
      res.status(502).send("No hemos podido abrir el pago. Inténtalo de nuevo en unos minutos.");
    }
  });

  /** 2) Stripe avisa cuando el pago se completa: guardamos el pedido y avisamos por email. */
  app.post("/webhook", express.raw({ type: "application/json", limit: "1mb" }), async (req, res) => {
    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, req.get("stripe-signature"), config.webhookSecret);
    } catch (err) {
      log.warn("Webhook con firma no válida:", err.message);
      return res.status(400).send("Firma no válida");
    }

    const paidTypes = ["checkout.session.completed", "checkout.session.async_payment_succeeded"];
    if (paidTypes.includes(event.type) && event.data.object.payment_status === "paid") {
      const order = orderFromSession(event.data.object, packs);
      if (store.add(order)) {
        log.info(`Pedido nuevo ${order.id} · ${order.pack.name} · ${order.amount} €${order.outsidePeninsula ? " · FUERA DE ZONA" : ""}`);
        await notifier.newOrder(order);
      }
    }
    res.json({ received: true });
  });

  /** 3) Panel privado para preparar los pedidos (usuario y contraseña del .env). */
  const auth = (req, res, next) => {
    const [user, pass] = Buffer.from((req.get("authorization") ?? "").replace(/^Basic /, ""), "base64")
      .toString()
      .split(":");
    if (safeEqual(user, config.admin.user) && safeEqual(pass ?? "", config.admin.password)) return next();
    res.set("WWW-Authenticate", 'Basic realm="Pedidos", charset="UTF-8"').status(401).send("Acceso restringido");
  };
  // Protección CSRF para las acciones del panel: solo se aceptan desde el propio panel.
  const sameOrigin = (req, res, next) => {
    const origin = req.get("origin") ?? req.get("referer") ?? "";
    if (origin.startsWith(`${req.protocol}://${req.get("host")}`)) return next();
    res.status(403).send("Origen no permitido");
  };

  app.get("/admin", auth, (req, res) => {
    const rows = store
      .list()
      .map((o) => {
        const a = o.address;
        const dir = a ? [a.line1, a.line2, `${a.postal_code} ${a.city}`, a.state].filter(Boolean).map(esc).join("<br>") : "—";
        return `<tr class="${o.status}${o.outsidePeninsula ? " zona" : ""}">
<td>${esc(new Date(o.createdAt).toLocaleString("es-ES", { timeZone: "Europe/Madrid" }))}</td>
<td><b>${esc(o.pack.name)}</b><br>${esc(o.pack.detail)}<br>${esc(o.amount.toFixed(2))} €</td>
<td>${esc(o.name)}<br>${esc(o.email)}<br>${esc(o.phone)}</td>
<td>${dir}${o.outsidePeninsula ? '<br><b class="warn">Fuera de la península: reembolsar</b>' : ""}</td>
<td><form method="post" action="/admin/pedidos/${encodeURIComponent(o.id)}">
<input name="tracking" placeholder="Nº seguimiento" value="${esc(o.tracking)}">
<select name="status">${["pendiente", "pedido al proveedor", "enviado", "reembolsado"]
          .map((s) => `<option${s === o.status ? " selected" : ""}>${s}</option>`)
          .join("")}</select>
<button>Guardar</button></form></td></tr>`;
      })
      .join("");
    res.set("Cache-Control", "no-store").send(`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Pedidos · ${esc(config.brand)}</title><style>
body{font:15px/1.45 system-ui,sans-serif;margin:0;padding:16px;color:#111827;background:#f3f4f6}
h1{font-size:22px}table{border-collapse:collapse;width:100%;background:#fff}
td,th{border-bottom:1px solid #e5e7eb;padding:10px;vertical-align:top;text-align:left}
tr.enviado{opacity:.55}tr.zona td{background:#fef2f2}.warn{color:#dc2626}
input,select,button{font:inherit;padding:6px 8px;margin:2px 0;width:100%;box-sizing:border-box}
button{background:#ea580c;color:#fff;border:0;border-radius:6px;cursor:pointer}
@media(max-width:800px){thead{display:none}tr{display:block;border-bottom:8px solid #f3f4f6}td{display:block}}
</style></head><body><h1>Pedidos (${store.list().length})</h1>
<p>Pagos y reembolsos: <a href="https://dashboard.stripe.com/payments">panel de Stripe</a>.</p>
<table><thead><tr><th>Fecha</th><th>Pack</th><th>Cliente</th><th>Dirección</th><th>Estado</th></tr></thead>
<tbody>${rows || '<tr><td colspan="5">Todavía no hay pedidos.</td></tr>'}</tbody></table></body></html>`);
  });

  app.post("/admin/pedidos/:id", auth, sameOrigin, express.urlencoded({ extended: false, limit: "2kb" }), async (req, res) => {
    const before = store.get(req.params.id);
    if (!before) return res.status(404).send("Pedido no encontrado");
    const allowed = ["pendiente", "pedido al proveedor", "enviado", "reembolsado"];
    const status = allowed.includes(req.body.status) ? req.body.status : before.status;
    const tracking = String(req.body.tracking ?? "").trim().slice(0, 80) || null;
    const wasShipped = before.status === "enviado";
    const order = store.update(req.params.id, { status, tracking });
    if (status === "enviado" && !wasShipped) await notifier.shipped(order);
    res.redirect(303, "/admin");
  });

  app.use((_req, res) => res.status(404).send("No encontrado"));
  return app;
}
