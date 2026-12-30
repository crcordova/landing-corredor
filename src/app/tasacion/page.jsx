import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Tasación de propiedades con datos de mercado",
  description:
    "Tasamos tu propiedad con algoritmos que analizan el mercado chileno en tiempo real. Obtén el precio óptimo para vender o arrendar rápido sin perder dinero. Incluida gratis en todos los planes.",
  alternates: { canonical: "/tasacion" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Tasación de propiedades",
  provider: { "@type": "RealEstateAgent", name: "DopDop" },
  areaServed: { "@type": "Country", name: "Chile" },
  description:
    "Tasación de propiedades con datos del mercado en tiempo real, incluida sin costo en todos los planes de corretaje de DopDop.",
};

const incluye = [
  "Análisis del mercado en tiempo real: usamos datos de ventas y arriendos comparables de tu zona.",
  "Precio óptimo de salida: ni sobreprecio que espanta interesados ni precio bajo que te hace perder.",
  "Informe con argumentos: sabrás por qué tu propiedad vale lo que vale.",
  "Actualización durante la venta: si el mercado se mueve, ajustamos la estrategia.",
];

export default function Tasacion() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Tasación de propiedades"
        titulo={
          <>
            No adivinamos el precio, <span className="destacado leading-[1.1]">lo calculamos</span>.
          </>
        }
        bajada="La tasación está incluida sin costo en todos nuestros planes de corretaje: es el punto de partida de una venta o arriendo bien hecho."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
            Qué incluye la tasación
          </h2>
          <ul className="space-y-5 max-w-3xl">
            {incluye.map((i) => (
              <li key={i} className="lista-item">
                <p className="texto-sec leading-relaxed">{i}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-3xl border-l-2 border-celeste pl-6">
            <p className="text-lg leading-relaxed">
              Usamos datos del mercado para encontrar el punto óptimo que
              maximiza tu ganancia sin castigar la velocidad de cierre. Un
              precio mal puesto cuesta meses de mercado; una tasación bien
              hecha, lo primero.
            </p>
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, quiero tasación de mi propiedad" />
    </>
  );
}
