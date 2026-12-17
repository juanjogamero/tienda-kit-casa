import nodemailer from "nodemailer";

/** Emails opcionales: aviso de pedido al dueño y número de seguimiento al cliente. Sin SMTP no hace nada. */
export function createNotifier(smtp, brand, log = console) {
  if (!smtp) {
    return { newOrder: async () => {}, shipped: async () => {} };
  }
  const transport = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: smtp.user ? { user: smtp.user, pass: smtp.pass } : undefined,
  });
  const send = async (msg) => {
    try {
      await transport.sendMail({ from: smtp.from, ...msg });
    } catch (err) {
      log.error("No se pudo enviar el email:", err.message);
    }
  };
  const addr = (a) => (a ? [a.line1, a.line2, `${a.postal_code} ${a.city}`, a.state].filter(Boolean).join(", ") : "—");

  return {
    newOrder: (o) =>
      smtp.ownerEmail &&
      send({
        to: smtp.ownerEmail,
        subject: `${o.outsidePeninsula ? "⚠️ FUERA DE ZONA · " : ""}Nuevo pedido: ${o.pack.name} · ${o.amount.toFixed(2)} €`,
        text: [
          `Pack: ${o.pack.name} (${o.pack.detail ?? ""})`,
          `Importe: ${o.amount.toFixed(2)} €`,
          `Cliente: ${o.name ?? "—"} · ${o.email ?? "—"} · ${o.phone ?? "—"}`,
          `Dirección: ${addr(o.address)}`,
          o.outsidePeninsula ? "\nATENCIÓN: dirección fuera de la península. Contacta con el cliente y reembolsa desde Stripe." : "",
          `\nStripe: https://dashboard.stripe.com/payments/${o.paymentIntent ?? ""}`,
        ].join("\n"),
      }),
    shipped: (o) =>
      o.email &&
      send({
        to: o.email,
        subject: `Tu pedido de ${brand} ya está en camino`,
        text: [
          `Hola${o.name ? ` ${o.name.split(" ")[0]}` : ""},`,
          "",
          `Tu pedido (${o.pack.name}) ya ha salido.`,
          o.tracking ? `Número de seguimiento: ${o.tracking}` : "",
          "",
          "Si tienes cualquier duda, responde a este email.",
          "",
          brand,
        ].join("\n"),
      }),
  };
}
