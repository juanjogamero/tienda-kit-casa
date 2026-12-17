import { ArrowUp, MessageCircle, ShoppingCart } from "lucide-react";
import { site } from "@/config/site";

/** Botón "Comprar ahora" fijo abajo y botones flotantes, igual que la competencia. */
export function StickyBuy() {
  return (
    <>
      <div className="fixed right-3 bottom-20 z-30 flex flex-col gap-2">
        {site.whatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp}`}
            rel="noopener"
            aria-label="Escríbenos por WhatsApp"
            className="flex size-12 items-center justify-center rounded-full bg-ok text-white shadow-lg"
          >
            <MessageCircle className="size-6" aria-hidden />
          </a>
        )}
        <a
          href="#"
          aria-label="Volver arriba"
          className="flex size-10 items-center justify-center rounded-full bg-ink/60 text-white shadow-lg backdrop-blur hover:bg-ink"
        >
          <ArrowUp className="size-5" aria-hidden />
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-1px_0_var(--color-line)] backdrop-blur">
        <a
          href="#comprar"
          className="mx-auto flex max-w-xl items-center justify-center gap-2 rounded-xl bg-cta py-3.5 text-lg font-bold text-white transition hover:bg-cta-dark"
        >
          <ShoppingCart className="size-5" aria-hidden />
          Comprar ahora
        </a>
      </div>
    </>
  );
}
