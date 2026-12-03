import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Natura | Luxury Villas in Lavington",
};

export default function Page() {
  return <DevelopmentDetail slug="natura" />;
}