import type React from "react";
import "./globals.css";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata = {
  title: "Simple Media - Marketing & Social Media",
  description:
    "Agencja marketingowa specjalizująca się w social media, projektach graficznych i strategiach marketingowych",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pl"
      className={`${inter.variable} ${manrope.variable} antialiased`}
    >
      <body className={inter.className}>{children}</body>
    </html>
  );
}
