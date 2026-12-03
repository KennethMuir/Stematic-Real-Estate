import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "1870 West | Luxury Apartments in Westlands",
};

export default function Page() {
  return <DevelopmentDetail slug="1870west" />;
}
