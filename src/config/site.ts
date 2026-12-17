/**
 * Configuración central de la tienda: marca, packs, precios, envío y datos legales.
 * Los componentes leen de aquí; no hace falta tocarlos para cambiar precios o textos.
 *
 * ⚠️ Revisa los campos marcados con TODO antes de publicar.
 */

import packsData from "../../packs.json";

export interface Pack {
  id: string;
  name: string;
  /** Qué lleva, en una línea */
  detail: string;
  price: number;
  /** Lo mismo comprado por separado en ESTA tienda (nunca un "precio antes" inventado) */
  separatePrice?: number;
  tag?: string;
}

/**
 * URL del servidor de pagos (tu VPS). Se fija al compilar con la variable
 * NEXT_PUBLIC_API_URL (en GitHub: Settings → Secrets and variables → Actions → Variables).
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api-tienda.unespacio.es";

export const site = {
  brand: "Taller en Casa", // TODO: comprueba marca (OEPM) y dominio libres
  domain: "tienda.unespacio.es", // TODO
  email: "hola@unespacio.es", // TODO
  whatsapp: "", // TODO opcional: "34600000000"

  productTitle: "Kit Casa: 9 puntas PH2 magnéticas + 50 tacos de expansión para reparar bisagras",

  shipping: { zone: "España peninsular", zoneShort: "península", days: "7–15 días laborables" },
  returnDays: 14,
  payments: ["Visa", "Mastercard", "PayPal", "Apple Pay", "Google Pay"], // según lo que actives en Stripe

  legal: {
    owner: "[Nombre y apellidos del titular]", // TODO
    taxId: "[NIF]", // TODO
    address: "[Dirección postal completa]", // TODO
  },
} as const;

export const packs: Pack[] = packsData.packs;

export const defaultPack = packs[0];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);

