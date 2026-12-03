import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Enchanting Oaks | Luxury Family Villas",
};

export default function Page() {
  return <DevelopmentDetail slug="enchantingoaks" />;
}
