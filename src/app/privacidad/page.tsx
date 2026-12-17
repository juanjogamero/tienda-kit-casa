import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Privacidad · ${site.brand}`, robots: { index: false } };

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable</h2>
      <p>
        {site.legal.owner}, NIF {site.legal.taxId}, {site.legal.address}. Contacto: {site.email}.
      </p>
      <h2>Qué datos tratamos y para qué</h2>
      <p>
        Nombre, dirección de envío, email y teléfono que nos facilitas al comprar, con la única finalidad de gestionar
        tu pedido, el envío y la atención posventa. Los datos de pago los trata directamente la pasarela de pago
        ([Stripe / PayPal]); nosotros no tenemos acceso a tu tarjeta.
      </p>
      <h2>Base legal y conservación</h2>
      <p>
        La ejecución del contrato de compraventa. Conservamos los datos durante el tiempo exigido por la normativa
        fiscal y de consumo.
      </p>
      <h2>Destinatarios</h2>
      <p>
        Proveedor y empresa de transporte (solo los datos necesarios para la entrega) y la pasarela de pago. [Indica si
        hay transferencias fuera del Espacio Económico Europeo y su garantía.]
      </p>
      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo
        a {site.email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).
      </p>
    </LegalPage>
  );
}
