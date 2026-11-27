import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Alves Elétrica — Soluções Elétricas Profissionais",
  description: "Serviços elétricos profissionais com 20 anos de experiência. Atendimento para empresas e residências.",
  metadataBase: new URL("https://alves-eletrica.vercel.app"),
  openGraph: {
    title: "Alves Elétrica",
    description: "Soluções elétricas com compromisso, qualidade e confiança.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}