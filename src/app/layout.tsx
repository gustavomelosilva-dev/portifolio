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
  title: "Gustavo Melo Silva | Full Stack Developer — DevPortfolio",
  description:
    "Portfólio profissional de Gustavo Melo Silva, Desenvolvedor Full Stack construindo aplicações web modernas, escaláveis e bem estruturadas com Next.js, TypeScript e Node.js.",
  keywords: [
    "Gustavo Melo Silva",
    "Full Stack Developer",
    "Desenvolvedor Full Stack",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Tailwind CSS",
    "Portfólio",
  ],
  authors: [{ name: "Gustavo Melo Silva", url: "https://github.com/gustavomelosilva-dev" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    title: "Gustavo Melo Silva | Full Stack Developer",
    description:
      "Desenvolvedor Full Stack construindo aplicações web modernas, escaláveis e bem estruturadas.",
    siteName: "gustavo.dev — DevPortfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gustavo Melo Silva | Full Stack Developer",
    description:
      "Desenvolvedor Full Stack construindo aplicações web modernas, escaláveis e bem estruturadas.",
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
