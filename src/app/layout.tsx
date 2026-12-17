import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import "./globals.css";

// Inter autoalojada: sin peticiones a Google Fonts (mejor para RGPD y velocidad).
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: `Kit Casa: 9 puntas PH2 + 50 tacos para bisagras · ${site.brand}`,
  description:
    "Arregla bisagras de armarios con tacos de expansión 6×14 mm y atornilla sin que la punta resbale con 9 puntas PH2 magnéticas. Envío gratis a la península.",
  openGraph: {
    title: `${site.brand} · Bisagras firmes y tornillos que no resbalan`,
    description:
      "Kit con 9 puntas PH2 magnéticas y 50 tacos de expansión para reparar bisagras. Envío gratis a la península.",
    locale: "es_ES",
    images: [{ url: "/productos/01-kit-casa-completo.jpg", width: 1000, height: 1000 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
