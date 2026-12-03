import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "DEVELOPMENTS",
};

export default function Page() {
  return <PortfolioPage slug="developments" />;
}
