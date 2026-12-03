import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sibyl Real Estate | Property in Kenya",
    template: "%s | Sibyl Real Estate",
  },
  description:
    "Discover premium property developments, homes for sale, rentals and real estate insights in Kenya with Sibyl Real Estate.",
  openGraph: {
    title: "Sibyl Real Estate",
    description: "Real estate. Reimagined.",
    type: "website",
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
