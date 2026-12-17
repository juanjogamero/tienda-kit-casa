import { Archive, Bath, Check, CookingPot, DoorClosed, Lock, Magnet, MessageCircle, Ruler, RotateCcw, Truck, X } from "lucide-react";
import { site } from "@/config/site";
import { findPhoto } from "@/lib/photos";
import { AnchorIllustration, BitTipIllustration, BitsIllustration, DoorIllustration } from "./illustrations";

/** Foto de public/productos si existe; si no, la ilustración propia. */
function PhotoOr({ keyword, fallback, className = "" }: { keyword: string; fallback: React.ReactNode; className?: string }) {
  const p = findPhoto(keyword);
  if (!p) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.src} alt={p.alt} width={1000} height={1000} loading="lazy" decoding="async" className={`w-full rounded-2xl ${className}`} />
  );
}

/**
 * "Detalles del producto": la tira larga de bloques visuales que usan las tiendas
 * de la competencia (allí son imágenes de AliExpress en inglés). Aquí, en español,
 * legible en móvil y centrada en el problema del cliente.
 */

// TODO: ajusta pasos y medidas a las instrucciones exactas del proveedor.
const steps = [
  { t: "Quita la bisagra y taladra el agujero gastado a 6 mm", d: "Con una broca de 6 mm, hasta la profundidad del taco." },
  { t: "Mete el taco de expansión", d: "A presión, hasta que quede a ras del tablero." },
  { t: "Atornilla la bisagra con la punta PH2", d: "Al apretar, el taco se abre por dentro y el tornillo vuelve a agarrar." },
];

const compare = {
  sin: [
    "Palillos o taco de madera con cola y a esperar que seque",
    "Mover la bisagra y hacer agujeros nuevos",
    "Cambiar la puerta o el lateral del mueble",
    "La punta resbala y se come la cabeza del tornillo",
  ],
  con: [
    "Taladro, taco y tornillo: listo en minutos",
    "La bisagra vuelve a su sitio de siempre",
    "Sin cambiar ninguna pieza del mueble",
    "Punta con dientes e imán que no se escapa",
  ],
};

const rooms = [
  { icon: CookingPot, t: "Cocina" },
  { icon: Bath, t: "Baño" },
  { icon: DoorClosed, t: "Armarios" },
  { icon: Archive, t: "Cajones y estanterías" },
];

// TODO: confirmar medidas con la ficha del proveedor.
const specs = [
  ["Puntas", "9 uds. PH2, de 25, 50, 65, 70, 75, 90, 100, 120 y 150 mm"],
  ["Encaje de las puntas", "Hexagonal de 1/4″ (atornilladores, taladros y llaves de impacto con portapuntas)"],
  ["Tacos", "50 uds. metálicos de expansión, 6 × 14 mm"],
  ["Tornillos", "50 uds. a juego, 4 × 16 mm"],
  ["Broca necesaria", "6 mm (no incluida)"],
];

const guarantees = [
  { icon: Truck, t: "Envío gratis", d: `A toda la ${site.shipping.zoneShort}, con número de seguimiento.` },
  { icon: Lock, t: "Pago seguro", d: "Pasarela cifrada. Nunca vemos ni guardamos tu tarjeta." },
  { icon: RotateCcw, t: `${site.returnDays} días para devolverlo`, d: "Sin dar explicaciones. Te devolvemos el dinero." },
  { icon: MessageCircle, t: "Atención en español", d: `Escríbenos a ${site.email} y te respondemos.` },
];

export function Details() {
  return (
    <section aria-labelledby="detalles" className="bg-white">
      <div className="sticky top-[5.75rem] z-10 flex border-b border-line bg-white text-center text-[15px] font-bold">
        <h2 id="detalles" className="flex-1 border-b-2 border-cta py-3 text-ink">
          Detalles del producto
        </h2>
        <a href="#ayuda" className="flex-1 py-3 text-muted hover:text-ink">
          Preguntas
        </a>
      </div>

      {/* 1. Gancho */}
      <div className="bg-night px-5 py-12 text-center text-white">
        <p className="text-[30px] font-extrabold leading-tight">
          ¿El tornillo de la bisagra da vueltas y <span className="text-sun">no aprieta</span>?
        </p>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/80">
          Con los años el agujero se gasta, la puerta se descuelga y no cierra bien. No hace falta cambiar el mueble.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <figure>
            <DoorIllustration fixed={false} className="mx-auto h-48 w-auto" />
            <figcaption className="mt-3 font-bold text-hot">Antes: descolgada</figcaption>
          </figure>
          <figure>
            <DoorIllustration fixed className="mx-auto h-48 w-auto" />
            <figcaption className="mt-3 font-bold text-[#34d399]">Después: como nueva</figcaption>
          </figure>
        </div>
      </div>

      {/* 2. Cómo se usa */}
      <div id="como-se-usa" className="px-5 py-12">
        <p className="text-center text-[28px] font-extrabold leading-tight">Arreglado en 3 pasos</p>
        <div className="mt-6">
          <PhotoOr
            keyword="apretar"
            fallback={
              <div className="rounded-2xl bg-paper p-4">
                <AnchorIllustration className="w-full" />
              </div>
            }
          />
        </div>
        <ol className="mt-8 space-y-6">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cta text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <div>
                <p className="text-lg font-bold leading-snug">{s.t}</p>
                <p className="mt-1 text-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* 3. Con / sin */}
      <div className="bg-sun px-5 py-12">
        <p className="text-center text-[28px] font-extrabold leading-tight">Con el kit o sin el kit</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5">
            <p className="font-extrabold text-hot">Sin el kit</p>
            <ul className="mt-3 space-y-3">
              {compare.sin.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <X className="mt-0.5 size-5 shrink-0 text-hot" strokeWidth={3} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ink p-5 text-white">
            <p className="font-extrabold text-sun">Con el Kit Casa</p>
            <ul className="mt-3 space-y-3">
              {compare.con.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-[#34d399]" strokeWidth={3} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Puntas */}
      <div className="bg-night px-5 py-12 text-white">
        <p className="text-center text-[28px] font-extrabold leading-tight">Puntas que no resbalan</p>
        <div className="mt-6">
          <PhotoOr keyword="punta-antideslizante" fallback={<BitTipIllustration className="w-full" />} />
        </div>
        <ul className="mt-6 space-y-4">
          <li className="flex gap-3">
            <Magnet className="size-6 shrink-0 text-sun" aria-hidden />
            <span>
              <b>Imán en la punta:</b> el tornillo se queda pegado y puedes atornillar con una sola mano.
            </span>
          </li>
          <li className="flex gap-3">
            <Check className="size-6 shrink-0 text-sun" aria-hidden />
            <span>
              <b>Dientes antideslizantes:</b> la punta muerde la cruz del tornillo y no se sale al apretar.
            </span>
          </li>
          <li className="flex gap-3">
            <Ruler className="size-6 shrink-0 text-sun" aria-hidden />
            <span>
              <b>9 longitudes:</b> de 25 a 150 mm para llegar al fondo de armarios y huecos estrechos.
            </span>
          </li>
        </ul>
        <div className="mt-8">
          <PhotoOr keyword="puntas-ph2" fallback={<BitsIllustration light className="w-full" />} />
        </div>
      </div>

      {/* 5. Dónde */}
      <div className="px-5 py-12">
        <p className="text-center text-[28px] font-extrabold leading-tight">Para toda la casa</p>
        <div className="mt-6">
          <PhotoOr keyword="tacos-de-expansion" fallback={null} />
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3">
          {rooms.map(({ icon: Icon, t }) => (
            <li key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-paper px-3 py-6 text-center font-bold">
              <Icon className="size-8 text-cta" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* 6. Qué incluye */}
      <div className="bg-paper px-5 py-12">
        <p className="text-center text-[28px] font-extrabold leading-tight">Qué incluye el Kit Casa</p>
        <div className="mt-6">
          <PhotoOr keyword="kit-casa" fallback={null} />
        </div>
        <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl bg-white">
          {specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-3.5">
              <dt className="font-bold">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 7. Garantías */}
      <div className="px-5 py-12">
        <p className="text-center text-[28px] font-extrabold leading-tight">Compra sin riesgo</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {guarantees.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex gap-3">
              <Icon className="size-7 shrink-0 text-ok" aria-hidden />
              <div>
                <p className="font-bold">{t}</p>
                <p className="text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <a
          href="#comprar"
          className="mt-10 flex justify-center rounded-xl bg-cta px-6 py-4 text-lg font-bold text-white hover:bg-cta-dark"
        >
          Elegir mi pack
        </a>
      </div>
    </section>
  );
}
