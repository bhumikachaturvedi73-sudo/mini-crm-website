import BlogClient from "./BlogClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | Insights Hub & Product Log Guides",
  description: "Read resources, guides, and strategy briefs written by B2B sales professionals on scaling pipelines, automated logs, and customer relationship software.",
  keywords: ["WAV-CRM Blog", "Sales Pipeline Strategy", "B2B CRM Guides", "Startup Growth"],
  alternates: {
    canonical: "https://wav-crm.io/blog",
  }
};

export default function BlogHubPage() {
  return <BlogClient />;
}
