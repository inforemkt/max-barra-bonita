import type { Metadata, Viewport } from "next";
import { WhatsAppClickTracking } from "@/components/site-behavior";
import { googleAdsId, googleAnalyticsId } from "@/lib/google-tags";
import "./globals.css";

const origin = "https://max-barra-bonita.vercel.app/";
const title = "Drogaria Max Barra Bonita | Entrega em até 30 min no bairro";
const socialDescription =
  "No Barra Bonita, entregamos em até 30 minutos e cobrimos ofertas da concorrência para moradores. Consulte as condições pelo WhatsApp (21) 97210-1919.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description:
    "Drogaria Max na Av. das Américas, 19005, Absolutto Business Towers, Recreio (RJ). Entrega em até 30 minutos no Barra Bonita. WhatsApp (21) 97210-1919.",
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
      { url: "/imagens/icon-192.png", type: "image/png", sizes: "192x192" },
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
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
        />
        <script id="google-tag-init">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${googleAdsId}');
          gtag('config', '${googleAnalyticsId}');
        `}</script>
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
        <WhatsAppClickTracking />
      </body>
    </html>
  );
}
