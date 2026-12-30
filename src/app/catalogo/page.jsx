import HeroPagina from "@/components/HeroPagina";
import JsonLd from "@/components/JsonLd";
import Cta from "@/components/Cta";
import TarjetaPropiedad from "@/components/TarjetaPropiedad";
import { todas } from "@/lib/propiedades";

export const metadata = {
  title: "Catálogo de propiedades",
  description:
    "Propiedades disponibles para venta y arriendo con DopDop, la corredora de precio fijo. Casas, departamentos, oficinas, locales y bodegas en Chile. Se actualiza semanalmente.",
  alternates: { canonical: "/catalogo" },
};

export default function Catalogo() {
  const propiedades = todas();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Catálogo de propiedades DopDop",
    numberOfItems: propiedades.length,
    itemListElement: propiedades.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.titulo,
      url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://dopdop.cl"}/catalogo/${p.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Catálogo"
        titulo={
          <>
            Propiedades <span className="destacado leading-[1.1]">disponibles</span>.
          </>
        }
        bajada="Casas, departamentos, oficinas, locales y bodegas publicadas por DopDop. Si ves algo que te interesa, conversamos directo: quien compra o arrienda no paga comisión."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          {propiedades.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {propiedades.map((p) => (
                <TarjetaPropiedad key={p.slug} p={p} />
              ))}
            </div>
          ) : (
            <div className="tarjeta-compacta p-12 text-center">
              <p className="text-xl font-semibold">El catálogo está en preparación</p>
              <p className="mt-3 texto-sec max-w-xl mx-auto leading-relaxed">
                Pronto publicaremos aquí las propiedades disponibles. Si quieres
                vender o arrendar la tuya, es buen momento para conversar.
              </p>
            </div>
          )}
        </div>
      </section>

      <Cta mensaje="Hola, vi el catálogo de DopDop y quiero conversar" />
    </>
  );
}
