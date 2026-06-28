import BlogDetailClient from "./BlogDetailClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  const titles: Record<string, string> = {
    "how-to-scale-sales-pipeline": "5 Strategies to Scale Your Startup Sales Pipeline",
    "why-your-team-hates-bulky-crms": "Why Sales Agents Avoid Bulky CRMs (And What to Do About It)",
    "reconciling-sales-data-automations": "How Automated Log Tracking Boosts Customer Retentions"
  };

  const title = titles[slug] || "Sales Insights & Product Updates";

  return {
    title: `${title} | WAV-CRM Blog`,
    description: `Read our comprehensive guide: ${title}. Learn pipeline management, productivity, and tech integrations from WAV-CRM.`,
    alternates: {
      canonical: `https://wav-crm.io/blog/${slug}`,
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  return <BlogDetailClient slug={resolvedParams.slug} />;
}
