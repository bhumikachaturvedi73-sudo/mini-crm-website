import AboutClient from "./AboutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | About Our Mission & Team",
  description: "Learn about the mission, values, and engineering team behind WAV-CRM, the high-density B2B pipeline command center built for operations speed.",
  keywords: ["About WAV-CRM", "WAV-CRM Team", "Founder Bhumish Patel", "B2B CRM Mission"],
  alternates: {
    canonical: "https://wav-crm.io/about",
  }
};

export default function AboutPage() {
  return <AboutClient />;
}
