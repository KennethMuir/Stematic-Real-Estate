import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "LIVING COLLECTION",
};

export default function Page() {
  return <PortfolioPage slug="living-collection" />;
}
