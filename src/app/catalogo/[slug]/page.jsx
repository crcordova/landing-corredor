import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Cta from "@/components/Cta";
import {
  porSlug,
  todas,
  tiposPropiedad,
  estadosPropiedad,
  textoPrecio,
  urlImagen,
} from "@/lib/propiedades";
import { site } from "@/lib/site";
import { ChevronLeft, BedDouble, Bath, Ruler, MapPin } from "lucide-react";

export function generateStaticParams() {
  return todas().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = porSlug(slug);
  if (!p) return {};
  const descripcion = p.descripcion
    ? p.descripcion.slice(0, 155)
    : `${p.titulo} en ${p.comuna}. ${textoPrecio(p.precios)}. Vía DopDop, la corredora de precio fijo.`;
  return {
    title: p.titulo,
    description: descripcion,
    alternates: { canonical: `/catalogo/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.titulo,
      description: descripcion,
      url: `${site.url}/catalogo/${p.slug}`,
      images: p.imagenes?.length ? [{ url: urlImagen(p, p.imagenes[0]) }] : undefined,
    },
  };
}

export default async function Propiedad({ params }) {
  const { slug } = await params;
  const p = porSlug(slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.titulo,
    description: p.descripcion,
    datePosted: p.publicada,
    image: p.imagenes?.map((f) => urlImagen(p, f)),
    address: {
      "@type": "PostalAddress",
      addressRegion: p.region,
      addressLocality: p.comuna,
      streetAddress: p.direccionAprox,
      addressCountry: "CL",
    },
    ...(p.coordenadas
      ? { geo: { "@type": "GeoCoordinates", latitude: p.coordenadas.lat, longitude: p.coordenadas.lng } }
      : {}),
    offers: p.precios?.venta
      ? { "@type": "Offer", priceCurrency: "CLF", price: p.precios.venta, availability: "https://schema.org/InStock" }
      : undefined,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
      { "@type": "ListItem", position: 2, name: "Catálogo", item: `${site.url}/catalogo` },
      { "@type": "ListItem", position: 3, name: p.titulo, item: `${site.url}/catalogo/${p.slug}` },
    ],
  };

  const principal = p.imagenes?.[0];
  const resto = p.imagenes?.slice(1) || [];
  const cerrada = p.estado && p.estado !== "disponible";

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumb} />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-10 md:pt-40">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm text-celeste hover:underline mb-6"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Catálogo
          </Link>
          <p className="etiqueta mb-4">
            {tiposPropiedad[p.tipo] || p.tipo} · {p.comuna}
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] max-w-3xl">
            {p.titulo}
          </h1>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 lg:grid-cols-5">
          {/* Galería: 1 imagen principal + hasta N en el array */}
          <div className="lg:col-span-3">
            {principal ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={urlImagen(p, principal)}
                  alt={`${p.titulo}, foto principal`}
                  className="w-full rounded-[18px] border border-white/10 object-cover h-80 md:h-[26rem]"
                />
                {resto.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {resto.map((f) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={f}
                        src={urlImagen(p, f)}
                        alt={`${p.titulo}, ${f}`}
                        className="w-full h-28 md:h-32 object-cover rounded-[14px] border border-white/10"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="tarjeta-compacta h-80 md:h-[26rem] flex items-center justify-center">
                <p className="texto-sec">Fotos próximamente</p>
              </div>
            )}
          </div>

          {/* Ficha */}
          <aside className="lg:col-span-2">
            <div className="tarjeta p-8">
              {cerrada && (
                <p className="text-xs font-medium text-gris border border-white/15 rounded-full px-3 py-1 inline-block mb-4">
                  {estadosPropiedad[p.estado] || p.estado}
                </p>
              )}
              <p className="etiqueta mb-3">Precio</p>
              <p className="text-3xl font-semibold tracking-tight text-celeste">
                {textoPrecio(p.precios)}
              </p>
              <p className="mt-2 text-xs texto-sec">
                Operación DopDop: quien compra o arrienda no paga comisión.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
                {p.dormitorios != null && (
                  <div className="flex items-center gap-2 text-gris">
                    <BedDouble className="w-4 h-4 text-celeste" aria-hidden="true" />
                    {p.dormitorios} dormitorios
                  </div>
                )}
                {p.banos != null && (
                  <div className="flex items-center gap-2 text-gris">
                    <Bath className="w-4 h-4 text-celeste" aria-hidden="true" />
                    {p.banos} baños
                  </div>
                )}
                {p.m2 != null && (
                  <div className="flex items-center gap-2 text-gris">
                    <Ruler className="w-4 h-4 text-celeste" aria-hidden="true" />
                    {p.m2} m²
                  </div>
                )}
                <div className="flex items-center gap-2 text-gris">
                  <MapPin className="w-4 h-4 text-celeste" aria-hidden="true" />
                  {p.comuna}
                </div>
              </dl>

              {p.destacados?.length > 0 && (
                <>
                  <p className="etiqueta mt-8 mb-4">Destacados</p>
                  <ul className="space-y-4">
                    {p.destacados.map((d) => (
                      <li key={d} className="lista-item">
                        <p className="texto-sec leading-relaxed">{d}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Descripción */}
      {p.descripcion && (
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <p className="etiqueta mb-6">Sobre la propiedad</p>
            <p className="text-lg texto-sec leading-relaxed">{p.descripcion}</p>
          </div>
        </section>
      )}

      <Cta mensaje={`Hola, me interesa la propiedad "${p.titulo}" del catálogo`} />
    </>
  );
}
