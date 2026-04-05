import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://open-links.vercel.app"),
  title: {
    default: "Open Links",
    template: "%s | Open Links",
  },
  description:
    "Open Links e uma landing page de links pessoais com visual moderno, tema claro e escuro, e acesso rapido aos principais canais de Thiago Franchin.",
  keywords: [
    "open links",
    "link na bio",
    "portfolio",
    "thiago franchin",
    "landing page",
    "next.js",
  ],
  authors: [{ name: "Thiago Franchin" }],
  creator: "Thiago Franchin",
  publisher: "Thiago Franchin",
  applicationName: "Open Links",
  category: "portfolio",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Open Links",
    title: "Open Links",
    description:
      "Uma pagina de links pessoais com acesso rapido ao canal, blog, portfolio e projetos de Thiago Franchin.",
  },
  twitter: {
    card: "summary",
    title: "Open Links",
    description:
      "Landing page de links pessoais com tema claro e escuro e acesso rapido aos principais canais.",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
