// Datos centrales del sitio. Un solo lugar para nombre, contacto y precios,
// para que las páginas no dupliquen texto ni números.
// PRECIOS: valores del Instagram (@godopdop), IVA incluido, pendientes de
// aprobación final de Hugo. Aplica un valor mínimo de propiedad.
export const site = {
  name: 'DopDop',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://dopdop.cl',
  claim: 'No pagues de más',
  tagline: 'La corredora de precio fijo',
  description:
    'Corredora de propiedades de precio fijo en Chile. Vendemos y arrendamos tu casa, oficina o bodega con tarifa fija en UF, sin comisiones por porcentaje. Tasación incluida y administración a costo fijo.',
  email: process.env.NEXT_PUBLIC_EMAIL || 'contacto@dopdop.cl',
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/godopdop',
  instagramHandle: '@godopdop',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
  location: 'Santiago, Chile',
};

// Mensaje de WhatsApp prellenado por servicio.
export function whatsappHref(mensaje) {
  if (!site.whatsapp) return null;
  const texto = mensaje ? `?text=${encodeURIComponent(mensaje)}` : '';
  return `https://wa.me/${site.whatsapp}${texto}`;
}

export const precios = {
  // FUENTE: precios.md (29 dic 2026). Bruto = con IVA incluido; neto = sin IVA.
  // Aplica un valor mínimo de propiedad. Administración y 0% de comisión
  // al comprador/arrendatario: pendiente de confirmación de Hugo.
  venta: [
    { tipo: 'Hogar', detalle: 'Casas y departamentos', neto: 200, bruto: 238 },
    { tipo: 'Comercial', detalle: 'Oficinas, locales y bodegas', neto: 300, bruto: 357 },
    { tipo: 'Industrial', detalle: 'Terrenos, sitios e industria', neto: 350, bruto: 416.5 },
  ],
  activacionVenta: [
    { tipo: 'Hogar', neto: 10, bruto: 11.9 },
    { tipo: 'Comercial', neto: 15, bruto: 17.85 },
    { tipo: 'Industrial', neto: 17.5, bruto: 20.825 },
  ],
  arriendo: [
    { tipo: 'Hogar', detalle: 'Casas y departamentos', neto: 20, bruto: 23.8 },
    { tipo: 'Comercial', detalle: 'Oficinas, locales y bodegas', neto: 30, bruto: 35.7 },
    { tipo: 'Industrial', detalle: 'Terrenos, sitios e industria', neto: 35, bruto: 41.65 },
  ],
  activacionArriendo: [
    { tipo: 'Hogar', neto: 2, bruto: 2.38 },
    { tipo: 'Comercial', neto: 3, bruto: 3.57 },
    { tipo: 'Industrial', neto: 3.5, bruto: 4.165 },
  ],
  administracion: { uf: 1.5, periodo: 'mensual' },
  tasacion: 'Incluida sin costo en todos nuestros planes',
};

// Formatea UF al estilo chileno: 11.9 -> "11,9", 238 -> "238".
export function uf(n) {
  return new Intl.NumberFormat('es-CL', { maximumFractionDigits: 3 }).format(n);
}

export const pasos = [
  {
    n: 1,
    titulo: 'Conversamos',
    texto: 'Nos cuentas qué quieres vender o arrendar.',
  },
  {
    n: 2,
    titulo: 'Preparamos',
    texto: 'Reunimos los documentos y las fotos de tu propiedad.',
  },
  {
    n: 3,
    titulo: 'Publicamos',
    texto: 'En portales inmobiliarios, con las visitas gestionadas.',
  },
  {
    n: 4,
    titulo: 'Cerramos',
    texto: 'Te acompañamos hasta cerrar el negocio.',
  },
];

export const navegacion = [
  { href: '/quienes-somos', label: 'Quiénes somos' },
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/blog', label: 'Blog' },
];

// Menú desplegable de servicios en el header.
export const serviciosMenu = [
  { href: '/venta', label: 'Venta de propiedades' },
  { href: '/arriendo', label: 'Arriendo de propiedades' },
  { href: '/tasacion', label: 'Tasación de propiedades' },
  { href: '/administracion', label: 'Administración de propiedades' },
];
