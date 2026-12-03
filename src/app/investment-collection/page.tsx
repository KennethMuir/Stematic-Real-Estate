import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "Investment Collection | Sibyl Real Estate",
};

export default function Page() {
  return <PortfolioPage slug="investment-collection" />;
}