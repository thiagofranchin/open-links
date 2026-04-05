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
  title: "Open Links",
  description: "Links mais usados para acessar seus sites favoritos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body
        className="
          min-h-screen
          bg-[url('/bg-mobile-light.png')]
          md:bg-[url('/bg-desktop-light.png')]
          dark:bg-[url('/bg-mobile.png')]
          dark:md:bg-[url('/bg-desktop.png')]
          bg-cover
          bg-center
          bg-no-repeat
        "
      >
        {children}
      </body>
    </html>
  );
}
