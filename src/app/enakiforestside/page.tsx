import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Enaki Forestside | Residential Resort Town in Nairobi",
};

export default function Page() {
  return <DevelopmentDetail slug="enakiforestside" />;
}