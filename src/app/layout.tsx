import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  applicationName: "STEMATIC CONSULT",
  title: {
    default: "STEMATIC CONSULT | Real Estate in Kenya",
    template: "%s | STEMATIC CONSULT",
  },
  description:
    "Discover premium property developments, homes for sale, rentals and real estate investment opportunities across Kenya with STEMATIC CONSULT.",
  openGraph: {
    title: "STEMATIC CONSULT | Real Estate in Kenya",
    description:
      "Discover exceptional property, premium developments and real estate investment opportunities across Kenya.",
    siteName: "STEMATIC CONSULT",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "STEMATIC CONSULT | Real Estate in Kenya",
    description:
      "Discover exceptional property, premium developments and real estate investment opportunities across Kenya.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}