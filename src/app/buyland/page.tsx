import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "BUYLAND",
};

export default function Page() {
  return <PortfolioPage slug="buyland" />;
}
