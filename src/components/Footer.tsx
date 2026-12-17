import { site } from "@/config/site";
import { Logo } from "./Logo";

const legal = [
  { href: "/aviso-legal/", label: "Aviso legal" },
  { href: "/privacidad/", label: "Privacidad" },
  { href: "/condiciones/", label: "Envíos y devoluciones" },
];

export function Footer() {
  return (
    <footer className="bg-ink pb-24 text-slate-300">
      <div className="mx-auto max-w-2xl px-5 py-10">
        <Logo inverted />
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
          {legal.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} {site.brand} · Envíos a {site.shipping.zone}
        </p>
      </div>
    </footer>
  );
}
