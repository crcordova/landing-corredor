import { todas } from "@/lib/publicaciones";
import { todasIncluidasCerradas } from "@/lib/propiedades";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://dopdop.cl";

export default function sitemap() {
  const rutas = [
    { ruta: "", prioridad: 1, frecuencia: "weekly" },
    { ruta: "/quienes-somos", prioridad: 0.8, frecuencia: "monthly" },
    { ruta: "/como-trabajamos", prioridad: 0.8, frecuencia: "monthly" },
    { ruta: "/venta", prioridad: 0.9, frecuencia: "monthly" },
    { ruta: "/arriendo", prioridad: 0.9, frecuencia: "monthly" },
    { ruta: "/tasacion", prioridad: 0.7, frecuencia: "monthly" },
    { ruta: "/administracion", prioridad: 0.9, frecuencia: "monthly" },
    { ruta: "/contacto", prioridad: 0.7, frecuencia: "monthly" },
    { ruta: "/catalogo", prioridad: 0.9, frecuencia: "weekly" },
    { ruta: "/blog", prioridad: 0.8, frecuencia: "weekly" },
  ];

  const estaticas = rutas.map((r) => ({
    url: `${base}${r.ruta}`,
    lastModified: new Date(),
    changeFrequency: r.frecuencia,
    priority: r.prioridad,
  }));

  const articulos = todas().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.fecha),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const propiedades = todasIncluidasCerradas().map((p) => ({
    url: `${base}/catalogo/${p.slug}`,
    lastModified: new Date(p.publicada || new Date()),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...estaticas, ...articulos, ...propiedades];
}
