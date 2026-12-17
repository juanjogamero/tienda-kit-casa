import Link from "next/link";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-5">
          <Link href="/">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-14">
        <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Plantilla orientativa. Revisa y completa los datos entre corchetes con un profesional antes de publicar.
        </p>
        <h1 className="mt-8 text-3xl font-extrabold tracking-tight">{title}</h1>
        <div className="mt-8 space-y-5 leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
