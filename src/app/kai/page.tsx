import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Kai | Seaside Residences in Diani",
};

export default function Page() {
  return <DevelopmentDetail slug="kai" />;
}