import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Poppins, Montserrat } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import { AttributionTracker } from "@/components/AttributionTracker";
import { AnalyticsClicks } from "@/components/AnalyticsClicks";
import { INSTAGRAM, FACEBOOK, LINKEDIN, WHATSAPP_BASE } from "@/lib/links";
import "./globals.css";

const GTM_ID = "GTM-KVLS6XLT";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#09111c",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sanivex.com.co"),
  title: {
    default: "Sanivex | Manejo Integrado de Plagas y Sanidad Ambiental en Barranquilla",
    template: "%s | Sanivex",
  },
  description:
    "Manejo Integrado de Plagas para empresas y hogares en Barranquilla y la Región Caribe: control de roedores, cucarachas y otros insectos, aves y termitas, y desinfección ambiental. Una alternativa técnica a la fumigación tradicional. Concepto sanitario vigente.",
  keywords: [
    "control de plagas",
    "control de plagas colombia",
    "fumigacion bucaramanga",
    "fumigacion santander",
    "sanidad ambiental",
    "manejo integrado de plagas",
    "MIP",
    "desratizacion",
    "control de roedores",
    "desinsectacion",
    "control de cucarachas",
    "control de termitas",
    "exclusion de palomas",
    "sanitizacion institucional",
    "desinfeccion ambiental",
    "normatividad sanitaria BPM",
    "bioseguridad empresarial",
  ],
  authors: [{ name: "Sanivex Sanidad Ambiental", url: "https://sanivex.com.co" }],
  creator: "Sanivex",
  publisher: "Sanivex",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sanivex | Manejo Integrado de Plagas y Sanidad Ambiental en Barranquilla",
    description:
      "Tu operación segura, nuestra razón de ser. Soluciones avanzadas en bioseguridad, control de vectores y sanidad ambiental institucional y corporativa en Colombia.",
    url: "https://sanivex.com.co",
    siteName: "Sanivex",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/logos/Logo Sanivex-09.png",
        width: 1200,
        height: 630,
        alt: "Sanivex - Control de Plagas y Sanidad Ambiental en Colombia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanivex | Manejo Integrado de Plagas y Sanidad Ambiental en Barranquilla",
    description:
      "Tu operación segura, nuestra razón de ser. Soluciones avanzadas en bioseguridad y control de vectores en Colombia.",
    images: ["/logos/Logo Sanivex-09.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Pest Control & Environmental Sanitation",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sanivex",
  },
  icons: {
    icon: [
      { url: "/logos/favicon-brand.png", sizes: "512x512", type: "image/png" },
      { url: "/logos/icon-white.png", sizes: "256x256", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/logos/favicon-brand.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/logos/favicon-brand.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "PestControlService",
      "@id": "https://sanivex.com.co/#organization",
      "name": "Sanivex - Control de Plagas y Sanidad Ambiental",
      "url": "https://sanivex.com.co",
      "logo": "https://sanivex.com.co/logos/brand-full-white.png",
      "image": "https://sanivex.com.co/logos/Logo%20Sanivex-09.png",
      "description":
        "Tu operación segura, nuestra razón de ser. Soluciones avanzadas en bioseguridad, control de vectores y sanidad ambiental institucional y corporativa en Colombia.",
      "telephone": "+573103387722",
      "email": "ventas@sanivex.com.co",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "CO",
        "addressRegion": "Santander",
        "addressLocality": "Bucaramanga"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 7.1193,
        "longitude": -73.1227
      },
      "areaServed": [
        { "@type": "Country", "name": "Colombia" },
        { "@type": "AdministrativeArea", "name": "Santander" },
        { "@type": "City", "name": "Bucaramanga" },
        { "@type": "City", "name": "Floridablanca" },
        { "@type": "City", "name": "Girón" },
        { "@type": "City", "name": "Piedecuesta" }
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "07:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday"],
          "opens": "08:00",
          "closes": "13:00"
        }
      ],
      "sameAs": [
        INSTAGRAM,
        FACEBOOK,
        LINKEDIN,
        WHATSAPP_BASE
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Servicios Especializados de Sanidad Ambiental",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Manejo Integrado de Plagas (MIP)",
              "description":
                "Protocolo técnico preventivo en 3 fases continuas según normativas sanitarias y BPM."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Control Avanzado de Roedores",
              "description":
                "Control técnico progresivo y exclusión estructural de roedores protegiendo cableados y tableros eléctricos."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Control Integral de Insectos",
              "description":
                "Control progresivo de cucarachas, hormigas, chinches y moscas con geles biorracionales y trampas UV."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Manejo y Exclusión de Aves",
              "description":
                "Barreras mecánicas pasivas y mallas de alta resistencia sin crueldad animal."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Control Profesional de Termitas",
              "description":
                "Diagnóstico acústico, termografía, inyección y barrera química perimetral contra termitas."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sanitización y desinfección de superficies",
              "description":
                "Nebulización en frío y desinfección ambiental contra virus, bacterias y hongos."
            }
          }
        ]
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Suspense fallback={null}>
          <AttributionTracker />
        </Suspense>
        <AnalyticsClicks />
        {children}
        <Toaster richColors position="top-right" theme="dark" />
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </body>
    </html>
  );
}
