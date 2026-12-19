import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClientHub — CRM & Gestão de Clientes e Projetos | Gustavo Melo Silva",
  description:
    "ClientHub é uma aplicação web moderna de CRM e gestão de clientes e projetos, desenvolvida por Gustavo Melo Silva com Next.js, TypeScript, Tailwind CSS e Framer Motion.",
  keywords: [
    "ClientHub",
    "CRM",
    "Gestão de Clientes",
    "Project Management",
    "Gustavo Melo Silva",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ],
  authors: [
    {
      name: "Gustavo Melo Silva",
      url: "https://github.com/gustavomelosilva-dev",
    },
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    title: "ClientHub — CRM & Gestão de Clientes e Projetos",
    description:
      "CRM executivo e gestão de carteira de clientes com pipeline de negociações, métricas em tempo real e persistência local segura.",
    siteName: "ClientHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClientHub — CRM & Gestão de Clientes e Projetos",
    description:
      "CRM executivo e gestão de carteira de clientes desenvolvido por Gustavo Melo Silva.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans text-text-primary antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
