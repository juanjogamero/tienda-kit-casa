import { Check, Lock, RotateCcw, ShoppingCart, Truck } from "lucide-react";
import { API_URL, defaultPack, formatPrice, packs, site } from "@/config/site";

/**
 * Bloque de compra: precio, título, garantías, selector de packs y botón.
 * El selector funciona solo con CSS (:has), sin JavaScript: el precio y el botón
 * cambian según el pack marcado. Al pulsar "Comprar ahora" el formulario se envía
 * a tu servidor (server/), que crea el pago en Stripe con el precio del servidor
 * y redirige a la pasarela.
 */
const css = [
  ".buy [data-show]{display:none}",
  ...packs.map((p) => `.buy:has(#pack-${p.id}:checked) [data-show="${p.id}"]{display:block}`),
  ...packs.map((p) => `.buy:has(#pack-${p.id}:checked) span[data-show="${p.id}"]{display:inline}`),
].join("");

const badges = [
  { icon: Truck, text: "Envío gratis" },
  { icon: Lock, text: "Pago seguro" },
  { icon: RotateCcw, text: `${site.returnDays} días de devolución` },
];

export function BuyBox() {
  return (
    <div className="buy bg-white px-4 pt-2 pb-6 lg:rounded-2xl lg:p-7">
      <style>{css}</style>

      {/* Precio del pack seleccionado */}
      {packs.map((p) => (
        <div key={p.id} data-show={p.id}>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[40px] font-extrabold leading-none tracking-tight text-cta">{formatPrice(p.price)}</span>
            {p.separatePrice && (
              <>
                <span className="text-lg text-muted">
                  <span className="sr-only">Comprando por separado costaría </span>
                  <s>{formatPrice(p.separatePrice)}</s>
                </span>
                <span className="rounded-md bg-hot px-2 py-0.5 text-sm font-bold text-white">
                  Ahorras {formatPrice(p.separatePrice - p.price)}
                </span>
              </>
            )}
          </div>
          {p.separatePrice && <p className="mt-1 text-sm text-muted">Precio tachado: lo mismo comprado por separado en esta tienda</p>}
        </div>
      ))}

      <h1 className="mt-4 text-xl font-bold leading-snug text-ink lg:text-2xl">
        【{defaultPack.name}】{site.productTitle.replace(/^Kit Casa: /, "")}
      </h1>

      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-y border-line py-3 text-sm font-medium text-ink">
        {badges.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-1.5">
            <Icon className="size-4 text-ok" aria-hidden />
            {text}
          </li>
        ))}
      </ul>

      <form method="post" action={`${API_URL}/checkout`} id="form-compra">
      <fieldset id="comprar" className="mt-5 scroll-mt-28">
        <legend className="text-base font-bold">Elige tu pack</legend>
        <div className="mt-3 space-y-2.5">
          {packs.map((p) => (
            <label
              key={p.id}
              htmlFor={`pack-${p.id}`}
              className="relative flex cursor-pointer items-center gap-3 rounded-xl border-2 border-line bg-white p-3.5 transition hover:border-cta/50 has-checked:border-cta has-checked:bg-cta-soft"
            >
              <input
                type="radio"
                name="pack"
                id={`pack-${p.id}`}
                value={p.id}
                defaultChecked={p.id === defaultPack.id}
                className="size-5 shrink-0 accent-cta"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-ink">{p.name}</span>
                <span className="block text-sm text-muted">{p.detail}</span>
              </span>
              <span className="text-right">
                <span className="block text-lg font-extrabold text-ink">{formatPrice(p.price)}</span>
                {p.separatePrice && (
                  <s className="block text-xs text-muted">{formatPrice(p.separatePrice)}</s>
                )}
              </span>
              {p.tag && (
                <span className="absolute -top-2.5 right-3 rounded-full bg-cta px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {p.tag}
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-6 py-4 text-lg font-bold text-white shadow-[0_8px_20px_-8px_rgba(234,88,12,0.7)] transition hover:bg-cta-dark active:scale-[0.99]"
      >
        <ShoppingCart className="size-5" aria-hidden />
        Comprar ahora
        {packs.map((p) => (
          <span key={p.id} data-show={p.id}>
            · {formatPrice(p.price)}
          </span>
        ))}
      </button>
      </form>

      <ul className="mt-4 space-y-1.5 text-sm text-muted">
        <li className="flex gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
          Pago seguro: {site.payments.join(", ")}
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
          Envío gratis con seguimiento · entrega en {site.shipping.days}
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
          Solo enviamos a la {site.shipping.zone} (no Baleares, Canarias, Ceuta ni Melilla)
        </li>
      </ul>
    </div>
  );
}
