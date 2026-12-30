"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TarjetaPropiedad from "@/components/TarjetaPropiedad";

// Carrusel horizontal de propiedades del catálogo. Si no hay propiedades,
// la sección muestra un estado vacío en el servidor (no se renderiza esto).
export default function Carrusel({ propiedades }) {
  const pista = useRef(null);

  const desplazar = (dir) => {
    pista.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="flex justify-end gap-2 mb-4">
        <button
          onClick={() => desplazar(-1)}
          aria-label="Propiedades anteriores"
          className="tarjeta-compacta !rounded-full p-2.5 text-gris hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => desplazar(1)}
          aria-label="Propiedades siguientes"
          className="tarjeta-compacta !rounded-full p-2.5 text-gris hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div
        ref={pista}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mb-4"
        aria-label="Propiedades disponibles"
      >
        {propiedades.map((p) => (
          <TarjetaPropiedad
            key={p.slug}
            p={p}
            className="w-[280px] shrink-0 snap-start"
          />
        ))}
      </div>
    </div>
  );
}
