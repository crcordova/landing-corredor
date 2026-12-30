// Hero compacto para páginas interiores: etiqueta, título y bajada.
export default function HeroPagina({ etiqueta, titulo, bajada }) {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-20">
        <p className="etiqueta mb-6">{etiqueta}</p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] max-w-3xl">
          {titulo}
        </h1>
        {bajada && (
          <p className="mt-6 text-lg md:text-xl texto-sec max-w-2xl leading-relaxed">
            {bajada}
          </p>
        )}
      </div>
    </section>
  );
}
