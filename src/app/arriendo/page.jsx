import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import TablaPrecios from "@/components/TablaPrecios";
import JsonLd from "@/components/JsonLd";
import { precios } from "@/lib/site";

export const metadata = {
  title: "Arriendo de propiedades con tarifa fija",
  description:
    "Arrienda tu casa, oficina o bodega con tarifa fija en UF e IVA incluido: evaluación de riesgo del arrendatario, contratos digitales y 0% de comisión para quien arrienda, así llegan más postulantes.",
  alternates: { canonical: "/arriendo" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Arriendo de propiedades",
  provider: { "@type": "RealEstateAgent", name: "DopDop" },
  areaServed: { "@type": "Country", name: "Chile" },
  description:
    "Arriendo de propiedades con tarifa fija en UF según tipo de propiedad, IVA incluido. Evaluación de riesgo del arrendatario y contratos digitales.",
  offers: {
    "@type": "Offer",
    priceCurrency: "CLF",
    price: precios.arriendo[0].bruto,
    priceSpecification: {
      "@type": "PriceSpecification",
      description:
        "Tarifa fija en UF según tipo de propiedad, IVA incluido. Se activa con un cobro de 2,38 a 4,165 UF según tipo, que se descuenta de la tarifa total al cierre.",
    },
  },
};

const incluye = [
  "Evaluación de riesgo: análisis de antecedentes financieros y comerciales de cada postulante.",
  "Contratos digitales: agilidad y respaldo legal en cada firma.",
  "Gestión de visitas: coordinamos y acompañamos cada visita a tu propiedad.",
  "Tasación incluida: calculamos el arriendo óptimo con datos del mercado en tiempo real.",
];

export default function Arriendo() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Arriendo de propiedades"
        titulo={
          <>
            Encuentra al <span className="destacado leading-[1.1]">arrendatario ideal</span>.
          </>
        }
        bajada="Tarifa fija en UF con IVA incluido y 0% de comisión para quien arrienda: tres veces más postulantes para elegir al mejor."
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
                Al no cobrar comisión al arrendatario, atraemos a más
                interesados. Eso te permite ser más exigente en la evaluación y
                encontrar al arrendatario ideal más rápido.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
              Precio fijo
            </h2>
            <TablaPrecios precios={precios.arriendo} activacion={precios.activacionArriendo} servicio="arriendo" />
            <p className="mt-6 text-sm texto-sec leading-relaxed">
              Cómo funciona: activas el plan con el cobro de activación y al
              cierre pagas el total, ya con la activación descontada. Un solo
              pago por cada arriendo cerrado, en UF, sin porcentajes sobre la
              renta mensual.
            </p>
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, me interesa el Plan de Arriendo" />
    </>
  );
}
