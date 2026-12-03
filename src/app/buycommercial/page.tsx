import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "BUYCOMMERCIAL",
};

export default function Page() {
  return <PortfolioPage slug="buycommercial" />;
}
