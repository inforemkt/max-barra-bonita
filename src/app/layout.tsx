import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const origin = "https://drogariamaxdapedra.com.br/";
const title = "Drogaria Max Barra Bonita | Farmácia com Entrega em 30 min";
const socialDescription =
  "Peça pelo WhatsApp e receba em até 30 minutos em Barra Bonita, Recreio. Vitaminas, beleza, higiene e produtos naturais, com atendimento de quem cuida de você.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description:
    "Drogaria Max Barra Bonita na Av. das Américas, 19005, Absolutto Business Towers, Recreio (RJ). Delivery em até 30 min. WhatsApp (21) 97210-1919.",
  alternates: {
    canonical: origin,
    languages: { "pt-BR": origin },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Drogaria Max Barra Bonita",
    title,
    description: socialDescription,
    url: origin,
    images: [{ url: "/imagens/og-barra-bonita-whatsapp.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
    images: ["/imagens/og-barra-bonita-whatsapp.png"],
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/imagens/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/imagens/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    "geo.region": "BR-RJ",
    "geo.placename": "Barra Bonita, Recreio, Rio de Janeiro",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0046a5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fontes/nunito-800.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fontes/nunito-400.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="image"
          href="/imagens/fachada-barra-bonita-whatsapp.png"
          fetchPriority="high"
        />
      </head>
      <body>
        {children}
        <Script id="original-google-tag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-5Q22VW8Q41');
        `}</Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5HGRFR5K"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5Q22VW8Q41"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
