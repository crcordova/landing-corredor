// Acceso a las publicaciones del blog. Hoy viven en un JSON local; en la
// versión 2 se migrará a un bucket R2 de Cloudflare: esta capa es el único
// punto que habrá que cambiar, la UI no se toca.
import datos from "@/data/publicaciones.json";

export function todas() {
  return [...datos].sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export function porSlug(slug) {
  return datos.find((p) => p.slug === slug);
}

export function fechaLarga(iso) {
  const fecha = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(fecha);
}
