import { Inter, Crimson_Text } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const crimson = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const viewport = {
  themeColor: "#040517",
};

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DopDop | Corredora de propiedades de precio fijo en Chile",
    template: "%s | DopDop",
  },
  description: site.description,
  keywords: [
    "corredora de propiedades precio fijo",
    "venta de propiedades comisión fija",
    "arriendo de propiedades sin comisión",
    "administración de propiedades UF fija",
    "tasación de propiedades Santiago",
    "corredora inmobiliaria Chile",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    title: "DopDop | No pagues de más",
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "DopDop | No pagues de más",
    description: site.description,
  },
};

// Datos estructurados: organización y corredora, para Google y LLMs.
const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  slogan: site.claim,
  url: site.url,
  description: site.description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressCountry: "CL",
  },
  areaServed: { "@type": "Country", name: "Chile" },
  priceRange: "UF fija por servicio",
  sameAs: [site.instagram],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${crimson.variable}`}>
      <body className="antialiased">
        <JsonLd data={jsonLdOrg} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
