import { site } from "@/lib/site";

// Tabla de precios por tipo de propiedad (venta o arriendo).
// PRECIOS: IVA incluido, aplican valores mínimos de propiedad (ver site.js).
export default function TablaPrecios({ precios, servicio }) {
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
            <th scope="col" className="px-6 py-4 font-medium text-right">Precio</th>
          </tr>
        </thead>
        <tbody>
          {precios.map((p) => (
            <tr key={p.tipo} className="border-b border-white/5 last:border-0">
              <td className="px-6 py-5">
                <p className="text-white font-medium">{p.tipo}</p>
                <p className="sm:hidden text-sm texto-sec">{p.detalle}</p>
              </td>
              <td className="px-6 py-5 texto-sec hidden sm:table-cell">{p.detalle}</td>
              <td className="px-6 py-5 text-right text-white font-semibold whitespace-nowrap">
                {new Intl.NumberFormat("es-CL").format(p.uf)} UF
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-4 bg-azul-profundo/40 text-xs texto-sec">
        Valores con IVA incluido. Aplica un valor mínimo de propiedad.
      </div>
    </div>
  );
}
