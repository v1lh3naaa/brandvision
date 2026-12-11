
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://brandvision-five.vercel.app"),

  title: {
    default: "BrandVision | Marketing & Estratégia",
    template: "%s | BrandVision",
  },

  description:
    "A BrandVision transforma desafios empresariais em oportunidades de crescimento através de consultoria estratégica, marketing, publicidade e gestão de tráfego pago em Angola.",

  applicationName: "BrandVision",

  keywords: [
    "BrandVision",
    "Marketing em Angola",
    "Consultoria empresarial em Angola",
    "Consultoria estratégica",
    "Marketing e publicidade",
    "Gestão de tráfego pago",
    "Estratégia empresarial",
    "Publicidade digital",
    "Crescimento empresarial",
    "Luanda",
  ],

  authors: [
    {
      name: "BrandVision",
    },
  ],

  creator: "BrandVision",

  publisher: "BrandVision",

  category: "Business",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "https://brandvision-five.vercel.app",
    siteName: "BrandVision",
    title: "BrandVision | Marketing & Estratégia",
    description:
      "Veja mais longe. Transformamos desafios empresariais em oportunidades através de estratégia, criatividade e tecnologia.",
  },

  twitter: {
    card: "summary",
    title: "BrandVision | Marketing & Estratégia",
    description:
      "Estratégia, criatividade e performance para transformar marcas e impulsionar negócios.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO">
      <body>{children}</body>
    </html>
  );
}
