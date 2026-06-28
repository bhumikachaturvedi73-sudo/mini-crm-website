import FeaturesClient from "./FeaturesClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | Product Features & Operational Modules",
  description: "Explore the core features of WAV-CRM, including lead processing, Kanban pipelines, team collaboration comment logs, notification alerts, and calendar sync.",
  keywords: ["WAV-CRM Features", "Lead Management Software", "Sales Kanban Board", "Outreach Automation Features"],
  alternates: {
    canonical: "https://wav-crm.io/features",
  }
};

export default function FeaturesPage() {
  return <FeaturesClient />;
}
