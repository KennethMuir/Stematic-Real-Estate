import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Nouveau | The Future of City Living",
};

export default function Page() {
  return <DevelopmentDetail slug="nouveau" />;
}
