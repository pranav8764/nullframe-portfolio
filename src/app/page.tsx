import { PortfolioExperience } from "@/components/PortfolioExperience";
import { profile } from "@/data/profile";
import { getContributions } from "@/lib/github";

export default async function Home() {
  return <PortfolioExperience contributions={await getContributions(profile.github)} />;
}
