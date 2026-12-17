import { site } from "@/config/site";

/** Símbolo: casa con cabeza de tornillo Phillips. Mismo dibujo que src/app/icon.svg y public/logo.svg. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 2.5 38 17.2V35a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V17.2Z" fill="#ea580c" />
      <circle cx="20" cy="25" r="9" fill="#fff" />
      <path d="M20 19.6v10.8M14.6 25h10.8" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2" aria-label={site.brand}>
      <LogoMark />
      <span className={`text-[18px] leading-none font-extrabold tracking-tight ${inverted ? "text-white" : "text-ink"}`}>
        Taller <span className="text-cta">en Casa</span>
      </span>
    </span>
  );
}
