import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, Mail, Package, Truck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `¡Pedido recibido! · ${site.brand}`, robots: { index: false } };

const steps = [
  { icon: Mail, t: "Ahora", d: "Te llega por email el recibo del pago." },
  { icon: Package, t: "En 1–3 días laborables", d: "Preparamos tu pedido y te enviamos el número de seguimiento." },
  { icon: Truck, t: `En ${site.shipping.days}`, d: "Lo recibes en casa, sin gastos de envío." },
];

export default function Gracias() {
  return (
    <main className="mx-auto min-h-dvh max-w-xl bg-white px-5 py-10">
      <Link href="/">
        <Logo />
      </Link>
      <CircleCheck className="mt-12 size-14 text-ok" aria-hidden />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">¡Gracias! Tu pedido está confirmado</h1>
      <p className="mt-3 text-lg text-muted">El pago se ha completado correctamente. Esto es lo que pasa ahora:</p>
      <ol className="mt-8 space-y-6">
        {steps.map(({ icon: Icon, t, d }) => (
          <li key={t} className="flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cta-soft text-cta">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-bold">{t}</p>
              <p className="text-muted">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10 rounded-2xl bg-paper p-5 text-[15px] text-muted">
        ¿Alguna duda con tu pedido? Escríbenos a{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-cta">
          {site.email}
        </a>{" "}
        indicando el email con el que compraste.
      </p>
    </main>
  );
}
