import type { Metadata } from "next";
import { ClassicPortfolioExperience } from "@/components/ClassicPortfolioExperience";

export const metadata: Metadata = {
  title: "Original City · Pranav Singh Rajoria",
  description: "The original NullFrame portfolio campus, preserved as an earlier edition.",
  alternates: { canonical: "/classic" },
  robots: { index: false, follow: true }
};

export default function ClassicPage() {
  return <ClassicPortfolioExperience />;
}
