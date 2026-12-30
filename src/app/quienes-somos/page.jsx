import HeroPagina from "@/components/HeroPagina";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dopdop.cl";

export const metadata = {
  title: "Quiénes somos",
  description:
    "DopDop es la corredora de precio fijo de Chile: tecnología para eliminar ineficiencias del corretaje y traspasar el ahorro al propietario. Conoce nuestra historia y modelo.",
  alternates: { canonical: "/quienes-somos" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Quiénes somos | DopDop",
  url: `${siteUrl}/quienes-somos`,
  mainEntity: {
    "@type": "RealEstateAgent",
    name: "DopDop",
    slogan: "No pagues de más",
    description:
      "Corredora de propiedades de precio fijo en Chile. Cobramos una tarifa fija en UF por servicio, sin comisiones por porcentaje.",
  },
};

const razones = [
  {
    titulo: "Comisión fija, no porcentual",
    texto:
      "Cobramos una tarifa fija en UF por servicio, con IVA incluido. Si tu propiedad vale más, nuestro precio no cambia.",
  },
  {
    titulo: "Tecnología donde el trabajo lo pide",
    texto:
      "Tasación con datos de mercado en tiempo real, pre-evaluación comercial de interesados y contratos digitales. La tecnología elimina trabajo manual, no tu ahorro.",
  },
  {
    titulo: "Cero comisión para quien compra o arrienda",
    texto:
      "El interesado no paga comisión, así que llegan más postulantes y eliges entre más opciones.",
  },
];

export default function QuienesSomos() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroPagina
        etiqueta="Quiénes somos"
        titulo={
          <>
            La corredora que cobró <span className="destacado leading-[1.1]">lo justo</span> primero.
          </>
        }
        bajada="Nacimos para terminar con las comisiones del 2% y del 10% que hoy no tienen justificación técnica. No cobramos barato, cobramos lo justo."
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl space-y-6 text-lg texto-sec leading-relaxed">
            <p>
              DopDop es una corredora de propiedades chilena con un modelo
              distinto: precio fijo. En lugar de cobrarte un porcentaje del
              valor de tu propiedad, cobramos una tarifa fija en UF por
              servicio, con IVA incluido.
            </p>
            <p>
              Detrás hay una razón técnica, no de marketing: vender una
              propiedad de 50.000 UF exige el mismo trabajo que vender una de
              5.000. Publicar, filtrar interesados, coordinar visitas y
              acompañar la escritura es el mismo proceso. Si el trabajo no
              cambia, el precio tampoco debería cambiar.
            </p>
            <p>
              Para lograr una tarifa menor y sostenible usamos tecnología en
              cada etapa: tasación con datos del mercado en tiempo real,
              pre-evaluación comercial de interesados, contratos digitales y
              seguimiento en línea. Eliminamos ineficiencias y traspasamos ese
              ahorro directo a tu bolsillo.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="etiqueta mb-6">Nuestro modelo</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl leading-[1.15] pb-1">
            Tres reglas que <span className="destacado leading-[1.1]">no negociamos</span>.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {razones.map((r) => (
              <div key={r.titulo} className="tarjeta-compacta p-8">
                <h3 className="text-xl font-semibold">{r.titulo}</h3>
                <p className="mt-3 texto-sec leading-relaxed">{r.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta mensaje="Hola, quiero conocer más sobre DopDop" />
    </>
  );
}
