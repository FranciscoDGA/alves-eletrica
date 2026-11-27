import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import {
  buildElectricianJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const viewport: Viewport = {
  themeColor: "#061830",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Serviços elétricos, instalações elétricas e manutenção elétrica para empresas, indústrias, galpões, comércios, condomínios, contêineres e residências. 20 anos de experiência profissional.",
  keywords: [
    "eletricista profissional",
    "serviços elétricos",
    "instalações elétricas",
    "manutenção elétrica",
    "eletricista industrial",
    "instalações elétricas comerciais",
    "manutenção elétrica empresarial",
    "instalações elétricas para galpões",
    "serviços elétricos para empresas",
  ],
  robots: siteConfig.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
    description:
      "Energia, segurança e confiança para seus projetos. Serviços elétricos para empresas, indústrias, comércios e residências com 20 anos de experiência.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
    description:
      "Instalações e manutenção elétrica empresarial, industrial, comercial e residencial com 20 anos de experiência profissional.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const electricianJsonLd = buildElectricianJsonLd();

  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-dark focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        <JsonLd data={organizationJsonLd} />
        <JsonLd data={electricianJsonLd} />
        <GoogleAnalytics />

        <Header />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
