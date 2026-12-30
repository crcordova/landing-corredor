import Link from "next/link";
import { notFound } from "next/navigation";
import HeroPagina from "@/components/HeroPagina";
import JsonLd from "@/components/JsonLd";
import Cta from "@/components/Cta";
import { porSlug, todas, fechaLarga } from "@/lib/publicaciones";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return todas().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = porSlug(slug);
  if (!p) return {};
  return {
    title: p.titulo,
    description: p.resumen,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      publishedTime: p.fecha,
      title: p.titulo,
      description: p.resumen,
      url: `${site.url}/blog/${p.slug}`,
    },
  };
}

function Bloque({ bloque }) {
  if (bloque.tipo === "h2") {
    return <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-12 mb-4">{bloque.texto}</h2>;
  }
  if (bloque.tipo === "ul") {
    return (
      <ul className="space-y-4 my-6">
        {bloque.items.map((i) => (
          <li key={i} className="lista-item">
            <p className="texto-sec leading-relaxed">{i}</p>
          </li>
        ))}
      </ul>
    );
  }
  return <p className="texto-sec leading-relaxed text-lg my-6">{bloque.texto}</p>;
}

export default async function Articulo({ params }) {
  const { slug } = await params;
  const p = porSlug(slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.titulo,
    description: p.resumen,
    datePublished: p.fecha,
    dateModified: p.fecha,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blog/${p.slug}` },
    keywords: p.etiquetas.join(", "),
    inLanguage: "es-CL",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
      { "@type": "ListItem", position: 3, name: p.titulo, item: `${site.url}/blog/${p.slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumb} />
      <HeroPagina
        etiqueta="Blog"
        titulo={p.titulo}
        bajada={p.resumen}
      />

      <article className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="flex flex-wrap items-center gap-4 text-sm texto-sec">
            <time dateTime={p.fecha}>{fechaLarga(p.fecha)}</time>
            <span aria-hidden="true">·</span>
            <span>{p.etiquetas.join(" · ")}</span>
          </div>

          <div className="mt-8 border-t border-white/10 pt-8">
            {p.contenido.map((bloque, i) => (
              <Bloque key={i} bloque={bloque} />
            ))}
          </div>

          <p className="mt-16 pt-8 border-t border-white/10">
            <Link href="/blog" className="text-celeste hover:underline">
              Ver todos los artículos
            </Link>
          </p>
        </div>
      </article>

      <Cta mensaje="Hola, leí un artículo del blog y quiero conversar" />
    </>
  );
}
