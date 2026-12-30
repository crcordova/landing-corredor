import Link from "next/link";
import {
  tiposPropiedad,
  estadosPropiedad,
  textoPrecio,
  urlImagen,
} from "@/lib/propiedadesUI";

// Tarjeta de propiedad para el carrusel del home y el catálogo.
export default function TarjetaPropiedad({ p, className = "" }) {
  const archivo = p.foto || p.imagenes?.[0];
  const cerrada = p.estado && p.estado !== "disponible";

  return (
    <Link
      href={`/catalogo/${p.slug}`}
      className={`tarjeta-compacta overflow-hidden flex flex-col transition-colors hover:border-celeste group ${className}`}
    >
      {archivo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={urlImagen(p, archivo)}
          alt={`${p.titulo}, ${p.comuna}`}
          className="w-full h-44 object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-44 bg-azul-profundo/40 flex items-center justify-center">
          <p className="text-sm text-gris">Foto próximamente</p>
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-gris">
            {tiposPropiedad[p.tipo] || p.tipo}
          </span>
          {cerrada && (
            <span className="text-xs font-medium text-gris border border-white/15 rounded-full px-2.5 py-1">
              {estadosPropiedad[p.estado] || p.estado}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug text-white group-hover:text-celeste transition-colors">
          {p.titulo}
        </h3>
        <p className="mt-1 text-sm texto-sec">{p.comuna}{p.region ? `, ${p.region}` : ""}</p>
        <p className="mt-3 text-celeste font-semibold">{textoPrecio(p.precios)}</p>
      </div>
    </Link>
  );
}
