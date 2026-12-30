import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";

// CTA final de página. Un solo bloque de contacto por página con la frase
// de marca de la guía: "Conversa con nosotros".
export default function Cta({
  titulo = (
    <>
      Conversa con nosotros y te explicamos <span className="destacado">sin compromiso</span>.
    </>
  ),
  mensaje,
}) {
  const href = whatsappHref(mensaje || "Hola, me gustaría obtener más información sobre DopDop");
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl mx-auto leading-[1.15] pb-1">
          {titulo}
        </h2>
        <p className="mt-4 texto-sec max-w-xl mx-auto">
          Te contamos cómo funciona nuestra tarifa fija y qué conviene a tu
          propiedad. Sin compromiso.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={href ?? `mailto:${site.email}?subject=Consulta%20DopDop`}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener" : undefined}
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
  );
}
