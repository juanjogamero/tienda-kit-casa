import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Aviso legal · ${site.brand}`, robots: { index: false } };

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal">
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico
        (LSSI-CE), se informa de los datos del titular de este sitio web:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Titular: {site.legal.owner}</li>
        <li>NIF: {site.legal.taxId}</li>
        <li>Domicilio: {site.legal.address}</li>
        <li>Email: {site.email}</li>
      </ul>
      <h2>Uso del sitio</h2>
      <p>
        El acceso a este sitio es gratuito e implica la aceptación de este aviso legal. El titular puede modificar los
        contenidos y condiciones sin previo aviso.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, diseño e ilustraciones de esta web pertenecen a {site.brand} o se usan con autorización de sus
        titulares. No está permitida su reproducción sin consentimiento.
      </p>
    </LegalPage>
  );
}
