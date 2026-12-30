# DopDop: sitio de la corredora de precio fijo

Sitio multipágina de DopDop (dopdop.cl), corredora de propiedades chilena con tarifa fija en UF. Construido para SEO y GEO (búsqueda en Google y en LLMs como ChatGPT o Perplexity): todo el contenido es server-rendered, con metadatos por página, datos estructurados JSON-LD, sitemap, robots y `llms.txt`.

Para leer esta guía: personas nuevas en el proyecto o agentes de IA (secciones marcadas con "Para el agente").

## Stack

- Next.js 16 (App Router, Server Components, Turbopack)
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- React 19, lucide-react para iconos
- Fuentes: Inter + Crimson Text (via `next/font`)
- Desplegable como sitio 100% estático (todas las rutas prerenderizadas)

## Comandos

```bash
npm run dev     # desarrollo en localhost:3000
npm run build   # build de producción (verifica que compile antes de entregar)
npm run lint    # eslint
npm run start   # sirve el build
```

## Guía de estilo visual

Basada en el diseño del Instagram @godopdop (la guía original "DopDop guia de estilo web.md" no está en el repositorio; este resumen es la referencia). Detalle:

- Colores: azul noche `#040517` (fondo), celeste `#7A98EB` (destacados, botones, enlaces), blanco (títulos), gris azulado `#A9B4D0` (texto secundario), azul medio `#42568B` (decoración, nunca texto), azul profundo `#273157` (bloques).
- El botón primario es celeste con texto azul noche (contraste), no blanco.
- Tarjetas: borde celeste al 60%, esquinas de 18px (clases `.tarjeta` y `.tarjeta-compacta` en `globals.css`).
- Destacados en títulos: serif itálica celeste (clase `.destacado`, Crimson Text).
- Etiquetas de sección: mayúsculas con línea celeste corta antes (clase `.etiqueta`).
- Frase de marca: "No pagues de más". Evitar "low-cost".

## Estructura del código

```
src/app/                    páginas (App Router)
  page.jsx                  home
  quienes-somos/            historia y modelo
  como-trabajamos/          4 pasos + FAQ
  venta/                    servicio: venta (tabla de precios)
  arriendo/                 servicio: arriendo (tabla de precios)
  tasacion/                 servicio: tasación (incluida en los planes)
  administracion/           servicio: administración (1,5 UF/mes)
  contacto/                 WhatsApp, Instagram, correo
  catalogo/                 catálogo de propiedades
  catalogo/[slug]/          ficha individual de cada propiedad
  blog/                     listado de publicaciones
  blog/[slug]/              artículo individual
  sitemap.js, robots.js     SEO técnico
src/components/             Header (nav con desplegable Servicios), Footer,
                            Cta (bloque de contacto final), HeroPagina,
                            TarjetaPropiedad, Carrusel, JsonLd
src/lib/site.js             datos centrales: marca, contacto, precios, nav
src/lib/publicaciones.js    acceso al blog (JSON local, v2: R2)
src/lib/propiedades.js      acceso al catálogo (lectura de JSON con node:fs, v2: R2)
src/lib/propiedadesUI.js    helpers client-safe del catálogo (sin node:fs)
src/data/publicaciones.json artículos del blog
src/data/propiedades/       catálogo: indice.json + un JSON por propiedad
public/llms.txt             guía del sitio para LLMs
```

Regla importante: `propiedades.js` usa `node:fs` (solo servidor). Los componentes cliente (`Carrusel`) deben importar de `propiedadesUI.js`.

## Contacto y variables de entorno

En `.env.local` (no subir a git con datos reales):

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número con código de país, sin `+` (ej: `56912345678`).
- `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_SITE_URL`.
- `NEXT_PUBLIC_R2_URL` (v2): base pública del bucket R2 de Cloudflare para las fotos del catálogo. Hoy las fotos viven en `public/propiedades/<slug>/`.

No dejar teléfonos o correos falsos en el código: siempre via `.env.local` o `src/lib/site.js`.

## Precios (fuente: precios.md, 29 dic 2026)

Totales con IVA incluido (bruto); el neto aparece en letra pequeña en las tablas:

| Tipo | Venta (total) | Arriendo (total) | Activación venta | Activación arriendo |
| --- | --- | --- | --- | --- |
| Hogar | 238 UF | 23,8 UF | 11,9 UF | 2,38 UF |
| Comercial | 357 UF | 35,7 UF | 17,85 UF | 3,57 UF |
| Industrial | 416,5 UF | 41,65 UF | 20,825 UF | 4,165 UF |

- La activación **se descuenta de la tarifa total al cierre**: no es un costo adicional (mensaje clave en todas las páginas de precios).
- Administración: 1,5 UF mensuales fijas. Tasación: incluida en todos los planes.
- Ubicación de los valores en el código: `src/lib/site.js` (`precios`, con `neto` y `bruto` por tipo). Cambiarlos ahí actualiza todas las páginas, tablas y JSON-LD.
- El ejemplo de ahorro del plan de venta usa 20.000 UF como propiedad de referencia (2% = 400 UF vs tarifa fija).

## Cómo publicar una propiedad del catálogo

1. Crear `src/data/propiedades/<slug>.json` (esquema completo documentado en `src/lib/propiedades.js`).
2. Agregar sus datos ligeros a `src/data/propiedades/indice.json` (mismo esquema, más `"foto"`).
3. Guardar las fotos en `public/propiedades/<slug>/` con la convención `foto-01.jpg`, `foto-02.jpg`, ... (el array `imagenes` del JSON define el orden de la galería, de 1 a N).

La ficha individual, el carrusel del home y la entrada en el sitemap se generan solas.

## Cómo publicar un artículo del blog

Agregar la entrada a `src/data/publicaciones.json` con `slug`, `titulo`, `fecha` (ISO), `resumen` (respuesta directa, citable por LLMs), `etiquetas` y `contenido` (bloques de tipo `p`, `h2`, `ul`).

## Convenciones de edición

- Páginas y componentes de servidor por defecto; `"use client"` solo para interactividad aislada (Header, Carrusel).
- Todo texto visible en español (Chile). Sin guiones largos (em dash) en el contenido.
- CTA de contacto: un solo bloque por página con la etiqueta "Conversa con nosotros" (función `whatsappHref` en `site.js` genera el link con mensaje prellenado).
- Antes de entregar: `npm run build` y `npm run lint` sin errores.

## Para el agente

> Trabaja con la guía de estilo y la estructura existente. No cambies precios, teléfonos ni slugs de páginas sin confirmación. Los cambios de contenido van en `src/lib/site.js`, `src/data/*.json` o las páginas; los de diseño, en `globals.css`. Verifica el build antes de terminar.

## Pendiente (al 29 de diciembre de 2026)

Contenido y negocio:

- [x] Precios actualizados según `precios.md` (29 dic 2026): totales con IVA incluido + cobros de activación descontados del total.
- [ ] Confirmar con Hugo la administración por 1,5 UF y el 0% de comisión para quien compra o arrienda (no vienen en `precios.md`).
- [ ] Definir e indicar el valor mínimo de propiedad (texto genérico en las tablas de precios).
- [ ] Validar el horario de atención en `/contacto` (hoy: lunes a viernes, 9:00 a 19:00).
- [ ] Revisar el teléfono de WhatsApp en `.env.local` (hoy: 56971234567).

SEO / lanzamiento:

- [ ] Verificar el sitio en Google Search Console y enviar `sitemap.xml`.
- [ ] Crear favicon real y Open Graph image (hoy no hay `og-image`).
- [ ] Página 404 personalizada.
- [ ] Reemplazar la foto de portada (`public/santiago-portada.jpg`) si hay una propia de mejor calidad.

Versión 2:

- [ ] Migrar catálogo de propiedades a R2 de Cloudflare: subir `propiedades/*.json` y fotos, y solo cambiar `NEXT_PUBLIC_R2_URL` (la capa de acceso está en `src/lib/propiedades.js`).
- [ ] Migrar las publicaciones del blog a R2: cambiar solo `src/lib/publicaciones.js`.
- [ ] Formulario de contacto con backend (hoy: WhatsApp, Instagram y correo directo).
- [ ] Captura de leads: botón flotante de WhatsApp con mensaje contextual por página.
