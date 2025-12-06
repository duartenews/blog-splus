import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SecretáriaPLUS | Blog Automatizado",
  description:
    "Insights, protocolos e novidades sobre automação de clínicas criados com IA pelo SecretáriaPLUS.",
  keywords: [
    "SecretáriaPLUS",
    "blog",
    "automação",
    "clínicas",
    "whatsapp",
    "inteligência artificial",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
