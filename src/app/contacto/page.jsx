import HeroPagina from "@/components/HeroPagina";
import JsonLd from "@/components/JsonLd";
import { site, whatsappHref } from "@/lib/site";
import { MessageCircle, Instagram, Mail } from "lucide-react";

export const metadata = {
  title: "Contacto",
  description:
    "Conversa con DopDop por WhatsApp o correo. Respondemos el mismo día: tarifa fija en UF para vender, arrendar o administrar tu propiedad en Chile.",
  alternates: { canonical: "/contacto" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contacto | DopDop",
  url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://dopdop.cl"}/contacto`,
  mainEntity: {
    "@type": "RealEstateAgent",
    name: "DopDop",
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Santiago", addressCountry: "CL" },
  },
};

const canales = [
  {
    icono: <MessageCircle className="w-6 h-6 text-celeste" aria-hidden="true" />,
    titulo: "WhatsApp",
    texto: "El camino más rápido. Cuéntanos qué quieres vender o arrendar y te respondemos el mismo día.",
    accion: whatsappHref("Hola, me gustaría obtener más información sobre DopDop"),
    etiqueta: "Conversa con nosotros",
    externo: true,
  },
  {
    icono: <Instagram className="w-6 h-6 text-celeste" aria-hidden="true" />,
    titulo: "Instagram",
    texto: `Publicamos contenido cada semana sobre venta, arriendo y administración. Escríbenos por DM en ${site.instagramHandle}.`,
    accion: site.instagram,
    etiqueta: site.instagramHandle,
    externo: true,
  },
  {
    icono: <Mail className="w-6 h-6 text-celeste" aria-hidden="true" />,
    titulo: "Correo",
    texto: "Cuéntanos los detalles de tu propiedad y te enviamos una propuesta con la tarifa exacta.",
    accion: `mailto:${site.email}?subject=${encodeURIComponent("Consulta DopDop")}`,
    etiqueta: site.email,
    externo: false,
  },
];

export default function Contacto() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Contacto"
        titulo={
          <>
            Conversa con <span className="destacado leading-[1.1]">nosotros</span>.
          </>
        }
        bajada="Sin formularios interminables: escríbenos y te respondemos el mismo día con tu tarifa exacta."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-6 md:grid-cols-3">
            {canales.map((c) => (
              <div key={c.titulo} className="tarjeta-compacta p-8 flex flex-col">
                {c.icono}
                <h2 className="mt-5 text-xl font-semibold">{c.titulo}</h2>
                <p className="mt-3 texto-sec leading-relaxed flex-1">{c.texto}</p>
                <a
                  href={c.accion}
                  target={c.externo ? "_blank" : undefined}
                  rel={c.externo ? "noopener" : undefined}
                  className="btn-secundario mt-6 self-start"
                >
                  {c.etiqueta}
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm texto-sec">
            Atendemos en {site.location}. Horario: lunes a viernes, de 9:00 a 19:00.
          </p>
        </div>
      </section>
    </>
  );
}
