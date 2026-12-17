import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Packs y precios: la misma fuente que usa la web (../packs.json). */
export function loadPacks(file = path.resolve(here, "../../packs.json")) {
  const { packs } = JSON.parse(fs.readFileSync(file, "utf8"));
  return new Map(packs.map((p) => [p.id, { ...p, amount: Math.round(p.price * 100) }]));
}

export function loadConfig(env = process.env) {
  const required = ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "SITE_URL", "ADMIN_USER", "ADMIN_PASSWORD"];
  const missing = required.filter((k) => !env[k]);
  if (missing.length) throw new Error(`Faltan variables de entorno: ${missing.join(", ")} (mira .env.example)`);

  return {
    port: Number(env.PORT ?? 4242),
    siteUrl: env.SITE_URL.replace(/\/$/, ""),
    stripeSecretKey: env.STRIPE_SECRET_KEY,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET,
    dataDir: path.resolve(env.DATA_DIR ?? path.resolve(here, "../data")),
    admin: { user: env.ADMIN_USER, password: env.ADMIN_PASSWORD },
    brand: env.BRAND ?? "Taller en Casa",
    smtp: env.SMTP_HOST
      ? {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT ?? 587),
          secure: env.SMTP_SECURE === "true",
          user: env.SMTP_USER,
          pass: env.SMTP_PASS,
          from: env.MAIL_FROM,
          ownerEmail: env.OWNER_EMAIL,
        }
      : null,
  };
}
