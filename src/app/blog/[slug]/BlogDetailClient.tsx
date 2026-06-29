"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Bookmark, Share2 } from "lucide-react";
import FadeIn from "@/components/animation/FadeIn";

interface BlogPostDetails {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  role: string;
  readTime: string;
  content: React.ReactNode;
}

const postsDetails: Record<string, BlogPostDetails> = {
  "how-to-scale-sales-pipeline": {
    slug: "how-to-scale-sales-pipeline",
    title: "5 Strategies to Scale Your Startup Sales Pipeline",
    category: "Sales Strategy",
    date: "June 24, 2026",
    author: "Bhumish Patel",
    role: "Founder & Chief Architect",
    readTime: "6 min read",
    content: (
      <div className="space-y-6 text-sm md:text-base text-muted-foreground leading-relaxed text-left">
        <p>
          For a scaling startup, sales pipelines represent the absolute pulse of growth. However, many founders mistakenly believe that expanding pipeline revenue requires scaling the sales team headcount. In reality, scaling is a question of process design, scoring systems, and automated logging tools.
        </p>
        
        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">1. Standardize Lead Definition Scoring</h3>
        <p>
          Not all incoming contacts hold equal budget values. By assigning numerical qualification weights based on business size, email domain validity, and active form responses, you prevent agents from wasting hours calling cold leads. Focus your primary energy on leads showing scores over 80.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">2. Eliminate Manual Activity Logs</h3>
        <p>
          Sales agents spend up to 30% of their active work hours logging emails, tracking phone timestamps, and copying WhatsApp summaries back into templates. Automated background syncs—which tie incoming communications directly back to customer timelines—give agents back 10+ hours weekly to close deals.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">3. Set Up Rigid Kanban Stage Triggers</h3>
        <p>
          Every stage in your Kanban board must have a binary definition. For example, a deal moves to "Meeting Booked" only when a calendar sync event is logged, and moves to "Proposal Sent" only when an attachment is uploaded. Clear rules remove guesswork from sales forecasts.
        </p>

        <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-foreground font-medium bg-card border-y border-r border-border py-3 pr-3 rounded-none">
          "Standardized processes convert 35% more pipeline deals simply because leads are followed up with at the optimal time."
        </blockquote>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">4. Automate Follow-up Triggers</h3>
        <p>
          Lead velocity decreases by 50% if follow-up intervals exceed 24 hours. Creating automated reminders or automatic draft templates when a lead changes pipeline stages keeps deals moving forward. Let your software do the tracking while you hold the human relationships.
        </p>
      </div>
    )
  },
  "why-your-team-hates-bulky-crms": {
    slug: "why-your-team-hates-bulky-crms",
    title: "Why Sales Agents Avoid Bulky CRMs (And What to Do About It)",
    category: "Productivity",
    date: "June 18, 2026",
    author: "Emily Cho",
    role: "Lead UI/UX Designer",
    readTime: "4 min read",
    content: (
      <div className="space-y-6 text-sm md:text-base text-muted-foreground leading-relaxed text-left">
        <p>
          SaaS software developers love packing dashboards with custom columns and multi-tier submenus. However, sales agents—who prioritize speed and execution—often find bloated CRMs confusing. When systems get in the way of sales calls, agents abandon them.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">The Cost of Bloated Interface Design</h3>
        <p>
          If adding a new client requires navigating 4 separate menu layers and filling out 15 optional textboxes, agents will log details on paper pads. This results in data silos, making company forecasting metrics highly inaccurate.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">How Minimal UI Design Restores Trust</h3>
        <p>
          To boost active CRM adoption, systems must highlight only core actionable items: active tasks, pipeline deals status, and customer timelines. Micro-interactions—like single-tap stage movements and filterable grids—keep data records clean and accurate without distracting team members.
        </p>
      </div>
    )
  },
  "reconciling-sales-data-automations": {
    slug: "reconciling-sales-data-automations",
    title: "How Automated Log Tracking Boosts Customer Retentions",
    category: "Technology",
    date: "May 29, 2026",
    author: "David Vance",
    role: "Director of Customer Success",
    readTime: "5 min read",
    content: (
      <div className="space-y-6 text-sm md:text-base text-muted-foreground leading-relaxed text-left">
        <p>
          In client relationships, communication gaps can lead to lost trust. If an agent calls a customer without realizing they spoke to support an hour earlier, it makes the company look disorganized. Automated logs reconcile contact data across all channels to build lasting relationships.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 uppercase">Unified Timeline Syncing</h3>
        <p>
          By consolidating email replies, WhatsApp conversations, and invoice payment logs into a single feed, agents can review a customer's history in seconds. This prevents embarrassing follow-up mistakes and ensures client retention remains high.
        </p>
      </div>
    )
  }
};

interface BlogDetailClientProps {
  slug: string;
}

export default function BlogDetailClient({ slug }: BlogDetailClientProps) {
  const post = postsDetails[slug] || postsDetails["how-to-scale-sales-pipeline"];

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Background Grids */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 50% 50% at 50% 10%, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 10%, black, transparent 80%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <article className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8 relative z-10">
        {/* Back to Blog */}
        <FadeIn direction="up" delay={0.1} className="mb-8 text-left">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover uppercase tracking-wider"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog Articles
          </Link>
        </FadeIn>

        {/* Header Info */}
        <FadeIn direction="up" delay={0.2} className="space-y-6 border-b border-border pb-8 text-left">
          <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-none uppercase tracking-widest border border-primary/20">
            {post.category}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl leading-tight uppercase">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-none bg-primary text-black flex items-center justify-center font-bold text-sm shadow-none">
                {post.author.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <p className="font-bold text-sm text-foreground uppercase">{post.author}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{post.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
            </div>
          </div>
        </FadeIn>

        {/* Main Body Content */}
        <FadeIn direction="none" delay={0.3} className="py-10">
          {post.content}
        </FadeIn>

        {/* Share / Save Actions Footer */}
        <FadeIn direction="up" className="border-t border-border pt-8 mt-6 flex justify-between items-center text-xs text-muted-foreground uppercase tracking-widest font-bold">
          <div className="flex gap-4">
            <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
              <Bookmark className="h-4 w-4" /> Save
            </button>
            <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
          <span>Enjoying the blog?</span>
        </FadeIn>
      </article>
    </div>
  );
}
