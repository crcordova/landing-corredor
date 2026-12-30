// Helpers puros de presentación, seguros para componentes cliente.
// TarjetaPropiedad se usa dentro del carrusel ("use client"), así que este
// módulo no puede tocar node:fs: el acceso a datos vive en propiedades.js.
export const tiposPropiedad = {
  hogar: "Hogar",
  comercial: "Comercial",
  industrial: "Industrial",
};

export const estadosPropiedad = {
  disponible: "Disponible",
  reservada: "Reservada",
  vendida: "Vendida",
  arrendada: "Arrendada",
};

// Base pública de las fotos: local (public/propiedades) hoy, R2 en la v2.
const baseImagenes = process.env.NEXT_PUBLIC_R2_URL || "/propiedades";

// Une la base de imágenes con el slug y el nombre de archivo.
export function urlImagen(propiedad, archivo) {
  return `${baseImagenes}/${propiedad.slug}/${archivo}`;
}

// Formatea los precios de una propiedad: "8.500 UF" y/o "40 UF/mes".
export function textoPrecio(precios) {
  if (!precios) return "Consultar";
  const partes = [];
  if (precios.venta) partes.push(`${new Intl.NumberFormat("es-CL").format(precios.venta)} UF`);
  if (precios.arriendo) partes.push(`${new Intl.NumberFormat("es-CL").format(precios.arriendo)} UF/mes`);
  return partes.length ? partes.join(" · ") : "Consultar";
}
