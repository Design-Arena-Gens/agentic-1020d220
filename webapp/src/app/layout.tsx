import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Linear Flow • Plataforma Moderna",
  description:
    "Plataforma moderna inspirada no Linear com navegação fluida, visão de projetos e ações rápidas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute -left-40 -top-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(138,86,255,0.35),rgba(16,18,38,0))] blur-3xl" />
          <div className="absolute -right-32 top-[30%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(74,71,255,0.28),rgba(14,19,37,0))] blur-3xl" />
          <div className="absolute bottom-[-220px] left-1/2 h-[600px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(53,173,255,0.22),rgba(14,19,37,0))] blur-3xl" />
        </div>
        <div className="relative min-h-screen">{children}</div>
      </body>
    </html>
  );
}
