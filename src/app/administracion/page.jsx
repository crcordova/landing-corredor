import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { precios } from "@/lib/site";

export const metadata = {
  title: "Administración de propiedades a costo fijo",
  description:
    "Administramos tu propiedad por 1,5 UF mensuales fijas: cobros automatizados, técnicos verificados, seguimiento digital y protección legal. Si sube tu arriendo, tu costo de administración no cambia.",
  alternates: { canonical: "/administracion" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Administración de propiedades",
  provider: { "@type": "RealEstateAgent", name: "DopDop" },
  areaServed: { "@type": "Country", name: "Chile" },
  description:
    "Administración de propiedades arrendadas con tarifa fija mensual en UF: recaudación, gestión de incidencias, seguimiento digital y protección legal.",
  offers: {
    "@type": "Offer",
    priceCurrency: "CLF",
    price: precios.administracion.uf,
    priceSpecification: { "@type": "PriceSpecification", description: "1,5 UF mensuales fijas, IVA incluido" },
  },
};

const incluye = [
  "Recaudación puntual: gestión automatizada de cobros para que recibas tu dinero sin retrasos.",
  "Gestión de incidencias: técnicos verificados para problemas de mantenimiento, sin sobreprecio.",
  "Seguimiento digital: dashboard con el estado de tus pagos y documentos, disponible 24/7.",
  "Protección legal: asesoría en renovaciones, reajustes de IPC y términos de contrato.",
];

export default function Administracion() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Administración de propiedades"
        titulo={
          <>
            Costo fijo, aunque tu arriendo <span className="destacado leading-[1.1]">suba</span>.
          </>
        }
        bajada="Libérate de las tareas operativas y asegura tu rentabilidad con un costo fijo de 1,5 UF mensuales, IVA incluido."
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
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
              Precio fijo mensual
            </h2>
            <div className="tarjeta p-8">
              <p className="etiqueta mb-4">Administración</p>
              <p className="text-5xl font-semibold tracking-tight">
                1,5 <span className="text-2xl texto-sec font-normal">UF / mes</span>
              </p>
              <p className="mt-4 text-sm texto-sec">
                IVA incluido. Sin porcentajes variables sobre tu renta.
              </p>
            </div>
            <div className="mt-8 border-l-2 border-celeste pl-6">
              <p className="text-lg leading-relaxed">
                En el modelo tradicional, si tu arriendo sube, tu corredor gana
                más. En DopDop el esfuerzo es el mismo, por eso el precio es el
                mismo: 1,5 UF siempre. Sin porcentajes, sin sorpresas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, me interesa el Plan de Administración" />
    </>
  );
}
