"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navegacion, serviciosMenu } from "@/lib/site";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="DopDop, inicio">
      {/* Logo: casa de línea celeste con esquinas inferiores redondeadas */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7a98eb"
        strokeWidth="2"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8z" />
      </svg>
      <span className="text-white text-xl font-semibold tracking-tight">
        DopDop
      </span>
    </Link>
  );
}

const claseLink = (activo) =>
  `text-sm font-medium transition-colors ${
    activo ? "text-celeste" : "text-gris hover:text-white"
  }`;

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const [serviciosAbierto, setServiciosAbierto] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 w-full z-50 bg-noche/95 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Logo />

        {/* Navegación escritorio: una sola línea */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Principal">
          <Link href={navegacion[0].href} className={claseLink(pathname === navegacion[0].href)}>
            {navegacion[0].label}
          </Link>
          <Link href={navegacion[1].href} className={claseLink(pathname === navegacion[1].href)}>
            {navegacion[1].label}
          </Link>

          {/* Servicios: desplegable */}
          <div
            className="relative"
            onMouseEnter={() => setServiciosAbierto(true)}
            onMouseLeave={() => setServiciosAbierto(false)}
          >
            <button
              onClick={() => setServiciosAbierto(!serviciosAbierto)}
              aria-expanded={serviciosAbierto}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                serviciosMenu.some((s) => pathname === s.href)
                  ? "text-celeste"
                  : "text-gris hover:text-white"
              }`}
            >
              Servicios
              <ChevronDown
                className={`w-4 h-4 transition-transform ${serviciosAbierto ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {serviciosAbierto && (
              <div className="absolute left-0 top-full pt-3">
                <div className="tarjeta-compacta p-2 w-60">
                  {serviciosMenu.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setServiciosAbierto(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm transition-colors ${
                        pathname === s.href
                          ? "text-celeste bg-celeste/10"
                          : "text-gris hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href={navegacion[2].href} className={claseLink(pathname === navegacion[2].href)}>
            {navegacion[2].label}
          </Link>
          <Link href={navegacion[3].href} className={claseLink(pathname === navegacion[3].href)}>
            {navegacion[3].label}
          </Link>
          <Link href="/contacto" className={claseLink(pathname === "/contacto")}>
            Contacto
          </Link>
        </nav>

        <Link href="/contacto" className="hidden lg:inline-flex btn-primario !px-5 !py-2 text-sm">
          Conversa con nosotros
        </Link>

        {/* Botón menú móvil */}
        <button
          className="lg:hidden text-white"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
        >
          {abierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {abierto && (
        <nav
          className="lg:hidden border-t border-white/10 bg-noche px-6 pb-6"
          aria-label="Menú móvil"
        >
          <Link
            href={navegacion[0].href}
            onClick={() => setAbierto(false)}
            className="block py-3 border-b border-white/5 text-gris hover:text-white"
          >
            {navegacion[0].label}
          </Link>
          <Link
            href={navegacion[1].href}
            onClick={() => setAbierto(false)}
            className="block py-3 border-b border-white/5 text-gris hover:text-white"
          >
            {navegacion[1].label}
          </Link>

          {/* Grupo de servicios */}
          <p className="pt-3 pb-1 text-xs uppercase tracking-[0.2em] text-gris">
            Servicios
          </p>
          {serviciosMenu.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={() => setAbierto(false)}
              className="block py-2.5 pl-3 border-b border-white/5 text-sm text-gris hover:text-white"
            >
              {s.label}
            </Link>
          ))}

          {[navegacion[2], navegacion[3], { href: "/contacto", label: "Contacto" }].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setAbierto(false)}
              className="block py-3 border-b border-white/5 text-gris hover:text-white"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            onClick={() => setAbierto(false)}
            className="btn-primario mt-5 w-full"
          >
            Conversa con nosotros
          </Link>
        </nav>
      )}
    </header>
  );
}
