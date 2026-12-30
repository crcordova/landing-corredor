import Link from "next/link";
import { Mail, Instagram, MessageCircle } from "lucide-react";
import { site, navegacion, serviciosMenu } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-noche">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-4">
        {/* Marca */}
        <div>
          <p className="text-white text-lg font-semibold mb-3">DopDop</p>
          <p className="text-sm texto-sec leading-relaxed">
            La corredora de precio fijo. Vendemos, arrendamos y administramos
            propiedades en Chile con tarifa fija en UF, sin porcentajes ni
            sorpresas.
          </p>
        </div>

        {/* Servicios */}
        <div>
          <p className="text-white font-medium mb-4">Servicios</p>
          <ul className="space-y-2.5">
            {serviciosMenu.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-sm texto-sec hover:text-white transition-colors">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sitio */}
        <div>
          <p className="text-white font-medium mb-4">Sitio</p>
          <ul className="space-y-2.5">
            {[...navegacion, { href: "/contacto", label: "Contacto" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm texto-sec hover:text-white transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <p className="text-white font-medium mb-4">Contacto</p>
          <ul className="space-y-3 text-sm texto-sec">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-celeste" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-celeste" aria-hidden="true" />
                {site.instagramHandle}
              </a>
            </li>
            {site.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-celeste" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            )}
            <li>{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-xs texto-sec">
          © {new Date().getFullYear()} DopDop. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
