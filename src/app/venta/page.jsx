import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import TablaPrecios from "@/components/TablaPrecios";
import JsonLd from "@/components/JsonLd";
import { precios } from "@/lib/site";

export const metadata = {
  title: "Venta de propiedades con tarifa fija",
  description:
    "Vende tu casa, oficina o bodega con tarifa fija en UF e IVA incluido: publicación en portales premium, pre-evaluación de interesados y gestión legal completa. Quien compra no paga comisión.",
  alternates: { canonical: "/venta" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Venta de propiedades",
  provider: { "@type": "RealEstateAgent", name: "DopDop" },
  areaServed: { "@type": "Country", name: "Chile" },
  description:
    "Venta de propiedades con tarifa fija en UF según tipo de propiedad, IVA incluido. Publicación en portales premium, pre-evaluación comercial de interesados y gestión legal completa.",
  offers: {
    "@type": "Offer",
    priceCurrency: "CLF",
    price: precios.venta[0].bruto,
    priceSpecification: {
      "@type": "PriceSpecification",
      description:
        "Tarifa fija en UF según tipo de propiedad, IVA incluido. Se activa con un cobro de 11,9 a 20,825 UF según tipo, que se descuenta de la tarifa total al cierre.",
    },
  },
};

const incluye = [
  "Publicación en portales premium: tu propiedad donde todos la buscan.",
  "Selección de interesados: filtramos a los compradores reales con pre-evaluación comercial.",
  "Gestión legal completa: redacción de promesa y acompañamiento hasta la escritura.",
  "Tasación incluida: calculamos el precio de salida con datos del mercado en tiempo real.",
];

export default function Venta() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Venta de propiedades"
        titulo={
          <>
            Vende tu propiedad por <span className="destacado leading-[1.1]">tarifa fija</span>.
          </>
        }
        bajada="Un precio fijo en UF, con IVA incluido, sin importar el valor de tu propiedad. Mientras más vale tu propiedad, más ahorras frente a la comisión tradicional del 2%."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
              Qué incluye el plan
            </h2>
            <ul className="space-y-5">
              {incluye.map((i) => (
                <li key={i} className="lista-item">
                  <p className="texto-sec leading-relaxed">{i}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-l-2 border-celeste pl-6">
              <p className="text-lg leading-relaxed">
                Quien compra no paga comisión. Sin ese freno, tu propiedad
                recibe más interesados y la venta se acelera.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
              Precio fijo
            </h2>
            <TablaPrecios precios={precios.venta} activacion={precios.activacionVenta} servicio="venta" />
            <p className="mt-6 text-sm texto-sec leading-relaxed">
              Cómo funciona: activas el plan con el cobro de activación y al
              cierre pagas el total, ya con la activación descontada. En UF,
              sin porcentajes. Compara: con la comisión tradicional del 2%,
              vender una propiedad de 20.000 UF cuesta 400 UF. Con DopDop el
              precio es fijo y no cambia con el valor de la venta.
            </p>
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, me interesa el Plan de Venta de Propiedades" />
    </>
  );
}
