import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrandVision | Marketing & Estratégia",
  description:
    "Estratégia, criatividade e performance para transformar marcas e impulsionar negócios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
