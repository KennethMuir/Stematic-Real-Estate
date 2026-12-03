import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Aura Riverside | Duplex Residences in Riverside",
};

export default function Page() {
  return <DevelopmentDetail slug="aura" />;
}