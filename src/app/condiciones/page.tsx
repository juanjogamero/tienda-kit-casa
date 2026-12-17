import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Condiciones, envíos y devoluciones · ${site.brand}`,
  robots: { index: false },
};

export default function Condiciones() {
  return (
    <LegalPage title="Condiciones de venta, envíos y devoluciones">
      <h2>Precios y pago</h2>
      <p>
        Los precios mostrados son finales e incluyen el envío a la {site.shipping.zone}. El pago se realiza por{" "}
        {site.payments.join(" o ")} a través de una pasarela segura.
      </p>
      <h2>Envíos</h2>
      <p>
        Enviamos solo a la {site.shipping.zone}. El plazo de entrega es de {site.shipping.days} desde la confirmación
        del pago. Recibirás el número de seguimiento por email.
      </p>
      <h2>Derecho de desistimiento</h2>
      <p>
        Dispones de {site.returnDays} días naturales desde la recepción para desistir de la compra sin indicar el motivo
        (arts. 102 y ss. del Real Decreto Legislativo 1/2007). Para ejercerlo, escríbenos a {site.email}. Te
        reembolsaremos el importe, incluido el envío inicial, en un plazo máximo de 14 días desde que nos lo comuniques.
        [Indica quién asume el coste de devolución y la dirección a la que debe enviarse.]
      </p>
      <h2>Garantía</h2>
      <p>
        Los productos cuentan con la garantía legal de conformidad de 3 años. Si recibes un producto defectuoso o
        distinto al pedido, escríbenos con una foto y lo solucionamos.
      </p>
    </LegalPage>
  );
}
