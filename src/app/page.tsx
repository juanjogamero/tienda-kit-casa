import { BuyBox } from "@/components/BuyBox";
import { Details } from "@/components/Details";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Help } from "@/components/Help";
import { StickyBuy } from "@/components/StickyBuy";
import { TopBar } from "@/components/TopBar";
import { packs, site } from "@/config/site";

// Datos estructurados (sin valoraciones: añádelas solo cuando sean reseñas reales).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: site.productTitle,
  brand: { "@type": "Brand", name: site.brand },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: Math.min(...packs.map((p) => p.price)).toFixed(2),
    highPrice: Math.max(...packs.map((p) => p.price)).toFixed(2),
    offerCount: packs.length,
    availability: "https://schema.org/InStock",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <TopBar />
      <main>
        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:items-start lg:gap-8 lg:px-4 lg:py-8">
          <div className="lg:sticky lg:top-28">
            <Gallery />
          </div>
          <BuyBox />
        </div>
        <div className="mx-auto mt-2 max-w-2xl lg:mt-6 lg:overflow-hidden lg:rounded-2xl">
          <Details />
          <Help />
        </div>
      </main>
      <Footer />
      <StickyBuy />
    </>
  );
}
