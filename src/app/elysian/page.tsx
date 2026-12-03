import type { Metadata } from "next";
import { DevelopmentDetail } from "@/components/development-detail";

export const metadata: Metadata = {
  title: "Elysian | Furnished Residences in Spring Valley",
};

export default function Page() {
  return <DevelopmentDetail slug="elysian" />;
}