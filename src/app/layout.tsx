import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Portada — serif display face used for all headings on ethos.com
const portada = localFont({
  variable: "--font-portada",
  display: "swap",
  src: [
    { path: "../../public/fonts/Portada-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Portada-Semibold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/Portada-SemiboldItalic.woff2", weight: "600", style: "italic" },
    { path: "../../public/fonts/Portada-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/Portada-BoldItalic.woff2", weight: "700", style: "italic" },
    { path: "../../public/fonts/Portada-Extrabold.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/Portada-ExtraboldItalic.woff2", weight: "800", style: "italic" },
  ],
});

// Hauss — sans face used for body copy and UI on ethos.com
const hauss = localFont({
  variable: "--font-hauss",
  display: "swap",
  src: [
    { path: "../../public/fonts/Hauss-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Hauss-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/Hauss-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Ethos | Affordable Online Life Insurance & Instant Quotes",
  description:
    "Get an instant life insurance quote online today! Ethos makes life insurance easy by offering you a dependable quote in seconds.",
  icons: {
    icon: [
      { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/seo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/seo/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${portada.variable} ${hauss.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
