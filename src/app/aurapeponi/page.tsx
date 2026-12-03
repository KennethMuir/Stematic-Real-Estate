import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Aura Peponi | Duplex Residences in Peponi",
};

export default function Page() {
  return <DevelopmentDetail slug="aurapeponi" />;
}