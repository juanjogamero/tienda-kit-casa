import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import Stripe from "stripe";
import { createApp } from "../src/app.js";
import { loadPacks } from "../src/config.js";
import { createOrderStore, isOutsidePeninsula } from "../src/orders.js";

const secret = "whsec_test_123";
const real = new Stripe("sk_test_dummy");
let created = [];
const fakeStripe = {
  checkout: { sessions: { create: async (p) => (created.push(p), { url: "https://checkout.stripe.com/c/pay/cs_test_1" }) } },
  webhooks: real.webhooks,
};
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pedidos-"));
const mails = [];
const config = { siteUrl: "https://tienda.unespacio.es", webhookSecret: secret, admin: { user: "juanjo", password: "clave-segura" }, brand: "Taller en Casa" };
const app = createApp({
  stripe: fakeStripe, config, packs: loadPacks(), store: createOrderStore(dir),
  notifier: { newOrder: async (o) => mails.push(["new", o.id]), shipped: async (o) => mails.push(["shipped", o.id]) },
  log: { info() {}, warn() {}, error() {} },
});
let server, base;
before(() => new Promise((r) => { server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; r(); }); }));
after(() => server.close());

const form = (o) => new URLSearchParams(o).toString();
const basic = "Basic " + Buffer.from("juanjo:clave-segura").toString("base64");

test("checkout: pack válido redirige a Stripe con el precio del servidor", async () => {
  const r = await fetch(`${base}/checkout`, { method: "POST", redirect: "manual", headers: { "content-type": "application/x-www-form-urlencoded" }, body: form({ pack: "kit", price: "0.01" }) });
  assert.equal(r.status, 303);
  assert.match(r.headers.get("location"), /^https:\/\/checkout\.stripe\.com/);
  const p = created.at(-1);
  assert.equal(p.line_items[0].price_data.unit_amount, 2495);
  assert.deepEqual(p.shipping_address_collection.allowed_countries, ["ES"]);
  assert.equal(p.phone_number_collection.enabled, true);
  assert.equal(p.metadata.pack, "kit");
  assert.match(p.success_url, /\/gracias\/\?pedido=\{CHECKOUT_SESSION_ID\}$/);
});

test("checkout: pack inventado se rechaza", async () => {
  const r = await fetch(`${base}/checkout`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: form({ pack: "gratis" }) });
  assert.equal(r.status, 400);
});

const session = (id, postal) => ({
  id, object: "checkout.session", created: 1797500000, payment_status: "paid", amount_total: 3995, currency: "eur",
  metadata: { pack: "kit" }, payment_intent: "pi_1",
  customer_details: { email: "cliente@example.com", phone: "+34600000000", name: "Ana Pérez" },
  collected_information: { shipping_details: { name: "Ana Pérez", address: { line1: "Calle Mayor 1", city: "Sevilla", postal_code: postal, country: "ES", state: "SE" } } },
});
const sendEvent = (obj, sig = true) => {
  const payload = JSON.stringify({ id: "evt_1", type: "checkout.session.completed", data: { object: obj } });
  const header = sig ? real.webhooks.generateTestHeaderString({ payload, secret }) : "t=1,v1=malo";
  return fetch(`${base}/webhook`, { method: "POST", headers: { "content-type": "application/json", "stripe-signature": header }, body: payload });
};

test("webhook: firma falsa se rechaza", async () => {
  assert.equal((await sendEvent(session("cs_x", "41001"), false)).status, 400);
});

test("webhook: guarda el pedido una sola vez y avisa", async () => {
  assert.equal((await sendEvent(session("cs_1", "41001"))).status, 200);
  assert.equal((await sendEvent(session("cs_1", "41001"))).status, 200); // reintento de Stripe
  const saved = JSON.parse(fs.readFileSync(path.join(dir, "orders.json"), "utf8"));
  assert.equal(saved.length, 1);
  assert.equal(saved[0].pack.name, "Kit Casa");
  assert.equal(saved[0].outsidePeninsula, false);
  assert.deepEqual(mails, [["new", "cs_1"]]);
});

test("webhook: marca pedidos de Baleares/Canarias como fuera de zona", async () => {
  await sendEvent(session("cs_2", "35001"));
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, "orders.json"), "utf8")).find((o) => o.id === "cs_2").outsidePeninsula, true);
  assert.equal(isOutsidePeninsula({ country: "ES", postal_code: "07001" }), true);
  assert.equal(isOutsidePeninsula({ country: "ES", postal_code: "28001" }), false);
});

test("admin: pide contraseña, escapa HTML y bloquea CSRF", async () => {
  assert.equal((await fetch(`${base}/admin`)).status, 401);
  await sendEvent({ ...session("cs_3", "41001"), customer_details: { email: "x@y.z", phone: "1", name: "<script>alert(1)</script>" }, collected_information: { shipping_details: { name: "<img src=x onerror=alert(1)>", address: { line1: "a", city: "b", postal_code: "41001", country: "ES" } } } });
  const html = await (await fetch(`${base}/admin`, { headers: { authorization: basic } })).text();
  assert.ok(!html.includes("<img src=x"));
  assert.ok(html.includes("&lt;img src=x"));
  const csrf = await fetch(`${base}/admin/pedidos/cs_1`, { method: "POST", redirect: "manual", headers: { authorization: basic, origin: "https://malo.com", "content-type": "application/x-www-form-urlencoded" }, body: form({ status: "enviado" }) });
  assert.equal(csrf.status, 403);
});

test("admin: marcar como enviado guarda seguimiento y avisa al cliente", async () => {
  const r = await fetch(`${base}/admin/pedidos/cs_1`, { method: "POST", redirect: "manual", headers: { authorization: basic, origin: base, "content-type": "application/x-www-form-urlencoded" }, body: form({ status: "enviado", tracking: "LP00123ES" }) });
  assert.equal(r.status, 303);
  const o = JSON.parse(fs.readFileSync(path.join(dir, "orders.json"), "utf8")).find((x) => x.id === "cs_1");
  assert.equal(o.status, "enviado");
  assert.equal(o.tracking, "LP00123ES");
  assert.deepEqual(mails.at(-1), ["shipped", "cs_1"]);
});
