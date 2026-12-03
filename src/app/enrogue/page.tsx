import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Enrogue | Apartments in Kileleshwa",
};

export default function Page() {
  return <DevelopmentDetail slug="enrogue" />;
}