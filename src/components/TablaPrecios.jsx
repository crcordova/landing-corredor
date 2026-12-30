import { uf } from "@/lib/site";

// Celda de precio: bruto (con IVA) como valor principal, neto debajo.
function CeldaPrecio({ bruto, neto }) {
  return (
    <td className="px-6 py-5 text-right whitespace-nowrap">
      <p className="text-white font-semibold">{uf(bruto)} UF</p>
      {neto != null && <p className="text-xs texto-sec">neto {uf(neto)} UF</p>}
    </td>
  );
}

// Tabla de precios por tipo de propiedad. Si viene `activacion`, muestra
// dos columnas: el cobro de activación y el total al cierre, con la nota
// de que la activación se descuenta del total.
export default function TablaPrecios({ precios, activacion, servicio }) {
  const conActivacion = Boolean(activacion);
  return (
    <div className="tarjeta overflow-hidden">
      <table className="w-full text-left">
        <caption className="sr-only">
          Precios de {servicio} de DopDop por tipo de propiedad, en UF e IVA incluido
        </caption>
        <thead>
          <tr className="border-b border-white/10 text-xs uppercase tracking-[0.2em] text-gris">
            <th scope="col" className="px-6 py-4 font-medium">Tipo</th>
            <th scope="col" className="px-6 py-4 font-medium hidden sm:table-cell">Propiedades</th>
            {conActivacion && (
              <th scope="col" className="px-6 py-4 font-medium text-right">Activación</th>
            )}
            <th scope="col" className="px-6 py-4 font-medium text-right">
              {conActivacion ? "Total al cierre" : "Precio"}
            </th>
          </tr>
        </thead>
        <tbody>
          {precios.map((p) => {
            const a = conActivacion
              ? activacion.find((x) => x.tipo === p.tipo)
              : null;
            return (
              <tr key={p.tipo} className="border-b border-white/5 last:border-0">
                <td className="px-6 py-5">
                  <p className="text-white font-medium">{p.tipo}</p>
                  <p className="sm:hidden text-sm texto-sec">{p.detalle}</p>
                </td>
                <td className="px-6 py-5 texto-sec hidden sm:table-cell">{p.detalle}</td>
                {conActivacion && <CeldaPrecio bruto={a.bruto} neto={a.neto} />}
                <CeldaPrecio bruto={p.bruto} neto={p.neto} />
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="px-6 py-4 bg-azul-profundo/40 text-xs texto-sec leading-relaxed">
        {conActivacion ? (
          <>
            La activación se descuenta de la tarifa total al cierre: no es un
            costo adicional. Valores con IVA incluido (el neto va en letra
            pequeña). Aplica un valor mínimo de propiedad.
          </>
        ) : (
          <>Valores con IVA incluido. Aplica un valor mínimo de propiedad.</>
        )}
      </div>
    </div>
  );
}
