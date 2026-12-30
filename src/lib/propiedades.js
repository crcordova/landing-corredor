// Acceso a las propiedades del catálogo.
//
// ESTRUCTURA DE DATOS (hoy local, v2 en R2 de Cloudflare):
//   src/data/propiedades/indice.json   -> lista ligera para catálogo y carrusel
//   src/data/propiedades/<slug>.json   -> ficha completa de cada propiedad
//   public/propiedades/<slug>/foto-NN.jpg -> fotos locales (v2: R2)
//
// ESQUEMA DEL INDICE (un objeto por propiedad):
//   {
//     "slug": "casa-las-condes",        // igual al nombre del archivo json
//     "titulo": "Casa en Las Condes",
//     "tipo": "hogar",                  // hogar | comercial | industrial
//     "operacion": ["venta", "arriendo"], // venta | arriendo (ambas si aplica)
//     "estado": "disponible",           // disponible | reservada | vendida | arrendada
//     "precios": { "venta": 8500, "arriendo": 40 }, // UF (arriendo: UF/mes)
//     "comuna": "Las Condes",
//     "region": "Metropolitana",
//     "foto": "foto-01.jpg"             // primera imagen, para el índice
//   }
//
// ESQUEMA DE LA FICHA (<slug>.json): igual al índice más:
//   "dormitorios": 4, "banos": 3, "m2": 240,
//   "direccionAprox": "Av. Apoquindo",
//   "coordenadas": { "lat": -33.4, "lng": -70.5 },
//   "imagenes": ["foto-01.jpg", "foto-02.jpg", ...], // 1 a N, este orden es el del carrusel
//   "descripcion": "...",
//   "destacados": ["..."],
//   "publicada": "2026-12-29"
//
// Las fotos se nombran por convención foto-01, foto-02, etc., dentro de la
// carpeta de la propiedad. La base de URL es local hoy (public/propiedades)
// y en la v2 será el bucket R2: solo cambia NEXT_PUBLIC_R2_URL.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const baseDatos = join(process.cwd(), "src", "data", "propiedades");

export function todas() {
  try {
    const indice = JSON.parse(
      readFileSync(join(baseDatos, "indice.json"), "utf8")
    );
    return indice.filter((p) => p.estado !== "vendida" && p.estado !== "arrendada");
  } catch {
    return [];
  }
}

export function todasIncluidasCerradas() {
  try {
    return JSON.parse(readFileSync(join(baseDatos, "indice.json"), "utf8"));
  } catch {
    return [];
  }
}

export function porSlug(slug) {
  try {
    return JSON.parse(readFileSync(join(baseDatos, `${slug}.json`), "utf8"));
  } catch {
    return null;
  }
}

// Reexporta los helpers de presentación para los componentes de servidor
// (ficha de propiedad). La fuente única está en propiedadesUI.js.
export {
  tiposPropiedad,
  estadosPropiedad,
  textoPrecio,
  urlImagen,
} from "@/lib/propiedadesUI";
