import { ChevronDown } from "lucide-react";
import { site } from "@/config/site";

const faqs = [
  {
    q: "¿Cuánto tarda en llegar?",
    a: `Entre ${site.shipping.days} a cualquier punto de la ${site.shipping.zone}. Cuando sale el pedido te enviamos el número de seguimiento por email.`,
  },
  {
    q: "¿Puedo pagar al recibirlo?",
    a: `No ofrecemos contrareembolso. Pagas con tarjeta o PayPal en una pasarela segura, y si no te convence tienes ${site.returnDays} días para devolverlo y te devolvemos el dinero. Con PayPal tienes además su protección al comprador.`,
  },
  {
    q: "¿Las puntas sirven para mi taladro o atornillador?",
    a: "Llevan encaje hexagonal de 1/4″, el estándar de la gran mayoría de atornilladores, taladros y llaves de impacto con portapuntas. La cruz es PH2, la más habitual en tornillos de muebles.",
  },
  {
    q: "¿Sirven los tacos para cualquier mueble?",
    a: "Están pensados para tableros de madera y aglomerado de armarios, cocinas y baños donde el tornillo ya no agarra. Si el tablero está roto o hinchado por la humedad, conviene sanear la zona antes.",
  },
  {
    q: "¿Necesito alguna herramienta más?",
    a: "Un taladro o atornillador y una broca de 6 mm para abrir el agujero gastado. La broca no va incluida.",
  },
];

const policies = [
  { t: "Envíos", d: `Gratis a la ${site.shipping.zone}. Entrega en ${site.shipping.days} con seguimiento.`, href: "/condiciones/" },
  {
    t: "Devoluciones",
    d: `${site.returnDays} días naturales desde la recepción para desistir sin dar motivos. Reembolso en un máximo de 14 días.`,
    href: "/condiciones/",
  },
  { t: "Garantía", d: "Garantía legal de 3 años. Si llega algo defectuoso, mándanos una foto y lo solucionamos.", href: "/condiciones/" },
  { t: "Privacidad", d: "Solo usamos tus datos para gestionar el pedido y el envío.", href: "/privacidad/" },
];

export function Help() {
  return (
    <section id="ayuda" aria-labelledby="ayuda-titulo" className="bg-white px-5 py-12">
      <h2 id="ayuda-titulo" className="text-center text-[28px] font-extrabold leading-tight">
        Preguntas frecuentes
      </h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left text-[17px] font-bold">
              {q}
              <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="pb-5 leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-14 text-center text-lg font-extrabold">Aviso a los usuarios</h2>
      <dl className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line text-[15px]">
        {policies.map((p) => (
          <div key={p.t} className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3.5">
            <dt className="font-bold">{p.t}</dt>
            <dd className="text-muted">
              {p.d}{" "}
              <a href={p.href} className="font-semibold text-cta hover:underline">
                Detalles
              </a>
            </dd>
          </div>
        ))}
        <div className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3.5">
          <dt className="font-bold">Contacto</dt>
          <dd className="text-muted">
            <a href={`mailto:${site.email}`} className="font-semibold text-cta">
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
