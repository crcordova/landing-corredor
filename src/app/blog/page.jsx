import Link from "next/link";
import HeroPagina from "@/components/HeroPagina";
import JsonLd from "@/components/JsonLd";
import Cta from "@/components/Cta";
import { todas, fechaLarga } from "@/lib/publicaciones";

export const metadata = {
  title: "Blog",
  description:
    "Guías y análisis de DopDop sobre venta, arriendo y administración de propiedades en Chile: costos reales, comisiones y cómo no pagar de más.",
  alternates: { canonical: "/blog" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog de DopDop",
  url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://dopdop.cl"}/blog`,
  description: "Artículos sobre venta, arriendo y administración de propiedades en Chile.",
};

export default function Blog() {
  const publicaciones = todas();
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Blog"
        titulo={
          <>
            Vende y arrienda <span className="destacado leading-[1.1]">sin pagar de más</span>.
          </>
        }
        bajada="Guías cortas y directas sobre costos, comisiones y decisiones que protegen tu patrimonio."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-6 md:grid-cols-3">
            {publicaciones.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="tarjeta-compacta p-8 flex flex-col transition-colors hover:border-celeste group"
              >
                <time dateTime={p.fecha} className="text-xs uppercase tracking-[0.2em] text-gris">
                  {fechaLarga(p.fecha)}
                </time>
                <h2 className="mt-4 text-xl font-semibold leading-snug text-white group-hover:text-celeste transition-colors">
                  {p.titulo}
                </h2>
                <p className="mt-3 text-sm texto-sec leading-relaxed flex-1">{p.resumen}</p>
                <span className="mt-5 text-sm text-celeste font-medium">Leer artículo</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, leo su blog y quiero conversar sobre mi propiedad" />
    </>
  );
}
