import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Tim Lang Productions",
  description: "Musikvideos, Image- & Werbevideos",
  openGraph: {
    title: "Tim Lang Productions",
    description: "Musikvideos, Image- & Werbevideos",
    url: "https://example.com",
    siteName: "Tim Lang Productions",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "de_CH",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },

  title: "Tim Lang Productions",
  description: "Musikvideos, Image- & Werbevideos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
