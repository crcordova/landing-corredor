import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { pasos } from "@/lib/site";

export const metadata = {
  title: "Cómo trabajamos",
  description:
    "Conversamos, preparamos, publicamos y cerramos: así trabaja DopDop, la corredora de precio fijo. Cuatro pasos con tarifa fija en UF y visitas gestionadas.",
  alternates: { canonical: "/como-trabajamos" },
};

const faqs = [
  {
    pregunta: "¿Cobran comisión por porcentaje de la venta?",
    respuesta:
      "No. Cobramos una tarifa fija en UF según el tipo de propiedad, con IVA incluido. No importa el valor final de la venta ni del arriendo: el precio no cambia.",
  },
  {
    pregunta: "¿Quién paga la comisión en DopDop?",
    respuesta:
      "Solo el propietario, con tarifa fija. Quien compra o arrienda no paga comisión, por eso llegan más postulantes a tu propiedad.",
  },
  {
    pregunta: "¿Qué es el cobro de activación?",
    respuesta:
      "Es un pago inicial pequeño para empezar a trabajar en tu propiedad: en venta va de 11,9 UF (hogar) a 20,825 UF (industrial) y en arriendo de 2,38 a 4,165 UF, con IVA incluido. Se descuenta de la tarifa total al cierre, así que no es un costo adicional.",
  },
  {
    pregunta: "¿Cuánto cuesta la tasación?",
    respuesta:
      "Nada. La tasación está incluida sin costo en todos nuestros planes de corretaje: la calculamos con datos del mercado en tiempo real.",
  },
  {
    pregunta: "¿Qué incluye el precio fijo?",
    respuesta:
      "Publicación en portales premium, pre-evaluación comercial de interesados, gestión de visitas, redacción de promesa y acompañamiento hasta la escritura o firma del contrato.",
  },
];

const detallePasos = [
  {
    n: pasos[0].n,
    titulo: pasos[0].titulo,
    texto: "Nos cuentas qué quieres vender o arrendar. Respondemos por WhatsApp o correo, normalmente el mismo día.",
  },
  {
    n: pasos[1].n,
    titulo: pasos[1].titulo,
    texto: "Tasamos tu propiedad con datos del mercado, revisamos documentos y coordinamos las fotos. Te entregamos un precio de salida realista, no un número para impresionarte.",
  },
  {
    n: pasos[2].n,
    titulo: pasos[2].titulo,
    texto: "Publicamos en portales inmobiliarios premium, filtramos interesados con pre-evaluación comercial y gestionamos las visitas por ti.",
  },
  {
    n: pasos[3].n,
    titulo: pasos[3].titulo,
    texto: "Redactamos la promesa, coordinamos la firma y te acompañamos hasta la escritura o el contrato de arriendo. Así de completo.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.pregunta,
    acceptedAnswer: { "@type": "Answer", text: f.respuesta },
  })),
};

export default function ComoTrabajamos() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Cómo funciona"
        titulo={
          <>
            Así trabajamos, en <span className="destacado leading-[1.1]">4 pasos</span>.
          </>
        }
        bajada="Un proceso claro de principio a fin: sabes qué pasa en cada etapa, cuánto cuesta y qué sigue."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="divide-y divide-white/10 border-y border-white/10">
            {detallePasos.map((p) => (
              <div key={p.n} className="grid gap-4 py-10 md:grid-cols-12 md:items-baseline">
                <span className="font-serif italic text-6xl text-celeste leading-none md:col-span-2" aria-hidden="true">
                  {p.n}
                </span>
                <h2 className="text-2xl font-semibold md:col-span-4">{p.titulo}</h2>
                <p className="texto-sec leading-relaxed md:col-span-6">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="etiqueta mb-6">Preguntas frecuentes</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl leading-[1.15] pb-1">
            Lo que <span className="destacado leading-[1.1]">todos preguntan</span>.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.pregunta} className="tarjeta-compacta p-8">
                <h3 className="text-lg font-semibold">{f.pregunta}</h3>
                <p className="mt-3 texto-sec leading-relaxed">{f.respuesta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, quiero vender o arrendar mi propiedad" />
    </>
  );
}
