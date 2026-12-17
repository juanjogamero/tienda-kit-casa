import Stripe from "stripe";
import { createApp } from "./app.js";
import { loadConfig, loadPacks } from "./config.js";
import { createNotifier } from "./notify.js";
import { createOrderStore } from "./orders.js";

const config = loadConfig();
const app = createApp({
  stripe: new Stripe(config.stripeSecretKey),
  config,
  packs: loadPacks(),
  store: createOrderStore(config.dataDir),
  notifier: createNotifier(config.smtp, config.brand),
});

app.listen(config.port, "127.0.0.1", () => {
  console.log(`Servidor de pagos escuchando en http://127.0.0.1:${config.port} (modo ${config.stripeSecretKey.startsWith("sk_live") ? "REAL" : "PRUEBAS"})`);
});
