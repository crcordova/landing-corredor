import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Cta from "@/components/Cta";
import Carrusel from "@/components/Carrusel";
import { site, precios, pasos, whatsappHref } from "@/lib/site";
import { todas } from "@/lib/propiedades";

// Datos estructurados: los cuatro servicios, para buscadores y LLMs.
const jsonLdServicios = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    { "@type": "Service", position: 1, name: "Venta de propiedades", provider: { "@type": "RealEstateAgent", name: "DopDop" }, areaServed: "Chile", offers: { "@type": "Offer", priceCurrency: "CLF", price: precios.venta[0].uf, description: "Tarifa fija en UF según tipo de propiedad, IVA incluido" } },
    { "@type": "Service", position: 2, name: "Arriendo de propiedades", provider: { "@type": "RealEstateAgent", name: "DopDop" }, areaServed: "Chile" },
    { "@type": "Service", position: 3, name: "Tasación de propiedades", provider: { "@type": "RealEstateAgent", name: "DopDop" }, areaServed: "Chile" },
    { "@type": "Service", position: 4, name: "Administración de propiedades", provider: { "@type": "RealEstateAgent", name: "DopDop" }, areaServed: "Chile" },
  ],
};

// Gráfica del problema: la comisión por porcentaje sube con el valor de la
// propiedad, la tarifa fija se mantiene. CSS puro, sin librerías.
const barras = [
  { etiqueta: "Menor valor", comision: 28, fija: 40 },
  { etiqueta: "Valor medio", comision: 56, fija: 40 },
  { etiqueta: "Mayor valor", comision: 88, fija: 40 },
];

function Grafica() {
  return (
    <figure className="tarjeta-compacta p-7 md:p-8">
      <div className="mb-5">
        <p className="text-lg md:text-xl font-semibold text-white">
          La tarifa fija no cambia con el precio de venta
        </p>
        <p className="mt-1 text-sm texto-sec">
          La comisión tradicional sí: crece con el valor de tu propiedad.
        </p>
      </div>
      <div className="flex items-end justify-around gap-6 h-72">
        {barras.map((b) => (
          <div key={b.etiqueta} className="flex flex-col items-center gap-3 flex-1 max-w-28">
            <div className="flex items-end gap-2 h-56 w-full justify-center">
              <div
                className="w-6 md:w-8 rounded-t-md bg-azul-medio"
                style={{ height: `${b.comision * 2}px` }}
                role="img"
                aria-label={`Comisión por porcentaje, ${b.etiqueta}: barra de altura ${b.comision} de 100`}
              />
              <div
                className="w-6 md:w-8 rounded-t-md bg-celeste"
                style={{ height: `${b.fija * 2}px` }}
                role="img"
                aria-label={`Tarifa fija DopDop, ${b.etiqueta}: barra constante de altura 40 de 100`}
              />
            </div>
            <p className="text-xs text-gris text-center">{b.etiqueta}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-xs text-gris flex flex-col gap-1.5">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-azul-medio inline-block" aria-hidden="true" />
          Comisión por porcentaje
          <span className="w-3 h-3 rounded-sm bg-celeste inline-block ml-3" aria-hidden="true" />
          Tarifa fija
        </span>
        <span>Ilustración referencial</span>
      </figcaption>
    </figure>
  );
}

const queHacemos = [
  { tipo: "Hogar", detalle: "Casas y departamentos" },
  { tipo: "Comercial", detalle: "Oficinas, locales y bodegas" },
  { tipo: "Industrial", detalle: "Terrenos, sitios e industria" },
];

const serviciosCards = [
  {
    href: "/venta",
    titulo: "Venta",
    texto: "Publicamos tu propiedad, filtramos interesados y acompañamos la escritura con tarifa fija.",
  },
  {
    href: "/arriendo",
    titulo: "Arriendo",
    texto: "Encontramos al arrendatario ideal. Sin comisión para quien arrienda: más postulantes para elegir.",
  },
  {
    href: "/tasacion",
    titulo: "Tasación",
    texto: "Calculamos el precio óptimo con datos del mercado en tiempo real. Incluida en todos los planes.",
  },
  {
    href: "/administracion",
    titulo: "Administración",
    texto: "Cobros automatizados, gestión de incidencias y seguimiento digital por UF fija mensual.",
  },
];

// Catálogo: propiedades disponibles, desde el índice local (v2: R2).
const propiedades = todas();

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLdServicios} />

      {/* Hero: foto de Santiago con degradado azul noche, contenido a la izquierda */}
      <section className="relative min-h-dvh flex items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/santiago-portada.jpg"
            alt="Vista de Santiago de Chile al atardecer, ciudad donde opera DopDop"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(4,5,23,0.96) 0%, rgba(4,5,23,0.82) 45%, rgba(4,5,23,0.35) 100%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20">
          <p className="etiqueta mb-6">{site.tagline}</p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-3xl">
            No pagues{" "}
            <span className="destacado leading-[1.1]">de más</span>.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gris max-w-xl leading-relaxed">
            Vendemos y arrendamos tu propiedad con tarifa fija en UF. Sin
            comisiones por porcentaje.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappHref("Hola, quiero conversar sobre mi propiedad")}
              target="_blank"
              rel="noopener"
              className="btn-primario"
            >
              Conversa con nosotros
            </a>
            <Link href="/como-trabajamos" className="btn-secundario">
              Cómo trabajamos
            </Link>
          </div>
        </div>
      </section>

      {/* El problema: texto a la izquierda, gráfica a la derecha */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="etiqueta mb-6">El problema</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] pb-1">
              Las comisiones por porcentaje <span className="destacado">suben</span> mientras más vale tu propiedad.
            </h2>
            <p className="mt-6 texto-sec leading-relaxed max-w-xl">
              En el modelo tradicional, la corredora cobra un porcentaje del
              valor de tu propiedad. Si tu propiedad vale más, la comisión sube
              sin que el trabajo cambie. En DopDop el esfuerzo es el mismo, así
              que el precio también: una tarifa fija en UF, con IVA incluido.
            </p>
          </div>
          <Grafica />
        </div>
      </section>

      {/* Qué hacemos: filas a lo ancho, como el carrusel de Instagram */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="etiqueta mb-6">Qué hacemos</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] pb-1 max-w-2xl">
            <span className="destacado leading-[1.1]">Vendemos y arrendamos</span> tu propiedad.
          </h2>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {queHacemos.map((q) => (
              <div key={q.tipo} className="flex items-center justify-between gap-6 py-8">
                <p className="text-2xl md:text-3xl font-semibold tracking-tight">{q.tipo}</p>
                <p className="texto-sec text-right">{q.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos: cuatro pasos en grilla */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="etiqueta mb-6">Cómo funciona</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] pb-1 max-w-2xl">
            Así trabajamos, en <span className="destacado leading-[1.1]">4 pasos</span>.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pasos.map((paso) => (
              <div key={paso.n} className="tarjeta-compacta p-8 flex gap-6">
                <span className="font-serif italic text-5xl text-celeste leading-none" aria-hidden="true">
                  {paso.n}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{paso.titulo}</h3>
                  <p className="mt-2 texto-sec leading-relaxed">{paso.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios: cuatro tarjetas con enlace a cada página */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="etiqueta mb-6">Nuestros servicios</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] pb-1 max-w-2xl">
            Precio fijo, <span className="destacado leading-[1.1]">sin sorpresas</span>.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviciosCards.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="tarjeta-compacta p-7 flex flex-col transition-colors hover:border-celeste group"
              >
                <h3 className="text-xl font-semibold text-white group-hover:text-celeste transition-colors">
                  {s.titulo}
                </h3>
                <p className="mt-3 text-sm texto-sec leading-relaxed flex-1">{s.texto}</p>
                <span className="mt-5 text-sm text-celeste font-medium">Ver servicio</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs texto-sec">
            Valores con IVA incluido. La activación se descuenta de la tarifa
            total al cierre. Aplica un valor mínimo de propiedad.
          </p>
        </div>
      </section>

      {/* Catálogo: carrusel de propiedades disponibles (vacío hasta cargar el índice) */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="etiqueta mb-6">Catálogo</p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] pb-1 max-w-2xl">
                Propiedades <span className="destacado leading-[1.1]">disponibles</span>.
              </h2>
            </div>
            <Link href="/catalogo" className="btn-secundario">
              Ver catálogo
            </Link>
          </div>
          {propiedades.length > 0 ? (
            <Carrusel propiedades={propiedades} />
          ) : (
            <div className="tarjeta-compacta p-12 text-center">
              <p className="text-xl font-semibold">El catálogo está en preparación</p>
              <p className="mt-3 texto-sec max-w-xl mx-auto leading-relaxed">
                Pronto publicaremos aquí las propiedades disponibles para venta
                y arriendo.
              </p>
            </div>
          )}
        </div>
      </section>

      <Cta mensaje="Hola, quiero conversar sobre mi propiedad" />
    </>
  );
}
