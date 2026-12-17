import { site } from "@/config/site";
import { Logo } from "./Logo";

const messages = [
  `Envío GRATIS a toda la ${site.shipping.zoneShort}`,
  "Pago 100% seguro con tarjeta y PayPal",
  `${site.returnDays} días para devolverlo`,
  `Entrega en ${site.shipping.days}`,
];

export function TopBar() {
  const line = messages.join("   ·   ");
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-line)]">
      <div className="overflow-hidden bg-ink py-2 text-sm font-semibold text-white" aria-label={messages.join(". ")}>
        <div className="marquee flex w-max whitespace-pre" aria-hidden>
          <span className="px-6">{line}</span>
          <span className="px-6">{line}</span>
        </div>
      </div>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Logo />
        <a href="#ayuda" className="text-[15px] font-semibold text-muted hover:text-ink">
          Ayuda
        </a>
      </div>
    </header>
  );
}
