import { photos } from "@/lib/photos";
import { AnchorIllustration, BitTipIllustration, BitsIllustration, DoorIllustration } from "./illustrations";

/**
 * Galería tipo "fotos de producto", como la de la competencia.
 * Primero van las fotos de public/productos/ (ver src/lib/photos.ts) y después
 * las imágenes propias en español. Si hay fotos, solo se mantiene la de "el problema".
 */
const photoSlides = photos.map((p, i) => ({
  id: `foto${i + 1}`,
  thumb: p.alt,
  thumbSrc: p.src as string | undefined,
  className: "bg-white",
  body: (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.src}
      alt={p.alt}
      width={1000}
      height={1000}
      className="h-full w-full object-cover"
      loading={i === 0 ? "eager" : "lazy"}
      fetchPriority={i === 0 ? "high" : "auto"}
      decoding="async"
    />
  ),
}));

const designed = [
  {
    id: "kit",
    thumb: "El kit",
    className: "bg-white",
    body: (
      <div className="flex h-full flex-col p-6">
        <p className="text-sm font-bold uppercase text-cta">Kit Casa</p>
        <p className="mt-1 text-[28px] font-extrabold leading-tight text-ink">
          Atornilla sin resbalar y arregla bisagras
        </p>
        <div className="mt-auto grid grid-cols-2 items-end gap-3">
          <BitsIllustration className="w-full" />
          <AnchorIllustration className="w-full" caption={false} />
        </div>
        <div className="mt-4 flex gap-2 text-sm font-bold">
          <span className="rounded-lg bg-ink px-3 py-1.5 text-white">9 puntas PH2</span>
          <span className="rounded-lg bg-sun px-3 py-1.5 text-ink">50 tacos 6×14 mm</span>
        </div>
      </div>
    ),
  },
  {
    id: "problema",
    thumb: "El problema",
    className: "bg-night",
    body: (
      <div className="flex h-full flex-col p-6 text-white">
        <p className="text-[28px] font-extrabold leading-tight">¿La puerta del armario se ha descolgado?</p>
        <div className="mt-auto grid grid-cols-2 gap-4 text-center">
          <figure>
            <DoorIllustration fixed={false} className="mx-auto h-44 w-auto" />
            <figcaption className="mt-2 inline-block rounded-md bg-hot px-2.5 py-1 text-sm font-bold">Antes</figcaption>
          </figure>
          <figure>
            <DoorIllustration fixed className="mx-auto h-44 w-auto" />
            <figcaption className="mt-2 inline-block rounded-md bg-ok px-2.5 py-1 text-sm font-bold">Después</figcaption>
          </figure>
        </div>
        <p className="mt-4 text-center text-lg font-semibold text-sun">Se arregla en minutos, sin cambiar el mueble</p>
      </div>
    ),
  },
  {
    id: "tacos",
    thumb: "Los tacos",
    className: "bg-sun",
    body: (
      <div className="flex h-full flex-col p-6">
        <p className="text-[28px] font-extrabold leading-tight text-ink">El tornillo vuelve a agarrar</p>
        <p className="mt-2 text-lg font-medium text-ink/80">Taco metálico de expansión 6×14 mm</p>
        <div className="mt-auto rounded-2xl bg-white/70 p-3">
          <AnchorIllustration className="w-full" />
        </div>
      </div>
    ),
  },
  {
    id: "puntas",
    thumb: "Las puntas",
    className: "bg-night",
    body: (
      <div className="flex h-full flex-col p-6 text-white">
        <p className="text-[28px] font-extrabold leading-tight">La punta no se sale del tornillo</p>
        <p className="mt-2 text-lg text-white/80">Cabeza PH2 con dientes y punta imantada</p>
        <BitTipIllustration className="mt-auto w-full" />
      </div>
    ),
  },
  {
    id: "medidas",
    thumb: "Medidas",
    className: "bg-white",
    body: (
      <div className="flex h-full flex-col p-6">
        <p className="text-[28px] font-extrabold leading-tight text-ink">9 longitudes, de 25 a 150 mm</p>
        <p className="mt-2 text-lg text-muted">Para llegar a los tornillos más escondidos</p>
        <BitsIllustration className="mt-auto w-full" />
        <p className="mt-2 text-center text-sm text-muted">Medidas en milímetros</p>
      </div>
    ),
  },
];

const slides = [
  ...photoSlides,
  ...designed
    .filter((d) => photoSlides.length === 0 || d.id === "problema")
    .map((d) => ({ ...d, thumbSrc: undefined as string | undefined })),
];

const script = `{
const g=document.getElementById('gallery');
if(g){
  const thumbs=[...document.querySelectorAll('[data-thumb]')];
  const go=i=>{const s=g.children[i];if(s)g.scrollTo({left:s.offsetLeft,behavior:'smooth'})};
  thumbs.forEach((t,i)=>t.addEventListener('click',e=>{e.preventDefault();go(i)}));
  const mark=()=>{const i=Math.round(g.scrollLeft/g.clientWidth);thumbs.forEach((t,j)=>t.setAttribute('aria-current',j===i?'true':'false'))};
  g.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});
  g.addEventListener('keydown',e=>{const i=Math.round(g.scrollLeft/g.clientWidth);if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
  mark();
}
}`;

export function Gallery() {
  return (
    <div>
      <div
        id="gallery"
        tabIndex={0}
        aria-label="Imágenes del producto"
        className="gallery flex aspect-square overflow-x-auto bg-white outline-none lg:rounded-2xl"
      >
        {slides.map((s, i) => (
          <section
            key={s.id}
            id={`foto-${s.id}`}
            aria-label={`Imagen ${i + 1} de ${slides.length}: ${s.thumb}`}
            className={`h-full w-full shrink-0 ${s.className}`}
          >
            {s.body}
          </section>
        ))}
      </div>
      <nav aria-label="Miniaturas" className="flex gap-2 overflow-x-auto px-4 py-3 lg:px-0">
        {slides.map((s) => (
          <a
            key={s.id}
            href={`#foto-${s.id}`}
            data-thumb
            aria-current="false"
            aria-label={`Ver imagen: ${s.thumb}`}
            className={`shrink-0 overflow-hidden rounded-lg border-2 border-line bg-white text-sm font-semibold text-muted aria-[current=true]:border-cta aria-[current=true]:text-ink ${
              s.thumbSrc ? "size-16" : "flex h-16 items-center px-3"
            }`}
          >
            {s.thumbSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.thumbSrc} alt="" width={64} height={64} loading="lazy" className="size-full object-cover" />
            ) : (
              s.thumb
            )}
          </a>
        ))}
      </nav>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </div>
  );
}
