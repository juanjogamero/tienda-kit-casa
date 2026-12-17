import fs from "node:fs";
import path from "node:path";

/**
 * Pedidos en un fichero JSON (data/orders.json). Suficiente para cientos de pedidos
 * al mes; Stripe sigue siendo la fuente oficial de los pagos.
 * Escritura atómica (fichero temporal + rename) para no corromperlo si se corta.
 */
export function createOrderStore(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const file = path.join(dataDir, "orders.json");
  let orders = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];

  const save = () => {
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(orders, null, 2));
    fs.renameSync(tmp, file);
  };

  return {
    list: () => [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    get: (id) => orders.find((o) => o.id === id),
    /** Devuelve false si el pedido ya existía (Stripe puede repetir un webhook). */
    add(order) {
      if (orders.some((o) => o.id === order.id)) return false;
      orders.push(order);
      save();
      return true;
    },
    update(id, changes) {
      const o = orders.find((x) => x.id === id);
      if (!o) return null;
      Object.assign(o, changes, { updatedAt: new Date().toISOString() });
      save();
      return o;
    },
  };
}

/** Códigos postales fuera de la península: Baleares (07), Canarias (35, 38), Ceuta (51), Melilla (52). */
export function isOutsidePeninsula(address) {
  if (!address || address.country !== "ES") return true;
  return /^(07|35|38|51|52)/.test(String(address.postal_code ?? "").trim());
}

/** Convierte una Checkout Session pagada en un pedido. */
export function orderFromSession(session, packs) {
  const shipping = session.collected_information?.shipping_details ?? session.shipping_details ?? null;
  const pack = packs.get(session.metadata?.pack);
  const address = shipping?.address ?? null;
  return {
    id: session.id,
    createdAt: new Date((session.created ?? Date.now() / 1000) * 1000).toISOString(),
    pack: pack ? { id: pack.id, name: pack.name, detail: pack.detail } : { id: session.metadata?.pack ?? "?" },
    amount: (session.amount_total ?? 0) / 100,
    currency: session.currency ?? "eur",
    email: session.customer_details?.email ?? null,
    phone: session.customer_details?.phone ?? null,
    name: shipping?.name ?? session.customer_details?.name ?? null,
    address,
    outsidePeninsula: isOutsidePeninsula(address),
    paymentIntent: typeof session.payment_intent === "string" ? session.payment_intent : (session.payment_intent?.id ?? null),
    status: "pendiente",
    tracking: null,
  };
}
