import type { Metadata } from "next";
import { Ubuntu, Ubuntu_Mono } from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

const ubuntuMono = Ubuntu_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ubuntu-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madimetja Terence Chuene | Ubuntu Portfolio",
  description:
    "Software Developer portfolio presented as an interactive Ubuntu desktop — Pretoria, South Africa.",
  openGraph: {
    title: "Madimetja Terence Chuene | Ubuntu Portfolio",
    description:
      "Explore skills, experience and projects through a Linux desktop experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ubuntu.variable} ${ubuntuMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
