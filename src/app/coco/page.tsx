import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Coco | Apartments in Brookside, Westlands",
};

export default function Page() {
  return <DevelopmentDetail slug="coco" />;
}