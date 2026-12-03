import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Sensei | Beachfront Residences in Nyali",
};

export default function Page() {
  return <DevelopmentDetail slug="sensei" />;
}
