import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Ankori | Urban Resort Residences",
};

export default function Page() {
  return <DevelopmentDetail slug="ankori" />;
}
