import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zino243.com"),
  title: "Aitor Sanchez | Full Stack Developer",
  description: "Desarrollador Full Stack especializado en React, Next.js, TypeScript, Node.js y Python. Tenerife, España. Disponible para proyectos.",
  keywords: ["Full Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "Python", "NestJS", "Desarrollador Web", "Tenerife", "Aitor Sanchez"],
  authors: [{ name: "Aitor Sanchez" }],
  creator: "Aitor Sanchez",
  publisher: "Aitor Sanchez",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://zino243.com",
    siteName: "Aitor Sanchez - Full Stack Developer",
    title: "Aitor Sanchez | Full Stack Developer",
    description: "Desarrollador Full Stack especializado en React, Next.js, TypeScript, Node.js y Python. Tenerife, España.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aitor Sanchez - Full Stack Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aitor Sanchez | Full Stack Developer",
    description: "Desarrollador Full Stack especializado en React, Next.js, TypeScript, Node.js y Python.",
    creator: "@aitordev",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  alternates: {
    canonical: "https://zino243.com"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-950`}
      >
        {children}
      </body>
    </html>
  );
}
