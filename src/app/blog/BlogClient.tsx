"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Calendar, User, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { SpotlightCard } from "@/components/animation/AwwwardsAnim";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "sales" | "productivity" | "technology";
  date: string;
  author: string;
  readTime: string;
  featured: boolean;
}

const blogPosts: BlogPost[] = [
  {
    slug: "how-to-scale-sales-pipeline",
    title: "5 Strategies to Scale Your Startup Sales Pipeline",
    excerpt: "Discover the exact process layouts, scoring metrics, and automation structures necessary to double your startup conversions without multiplying agency headcount.",
    category: "sales",
    date: "June 24, 2026",
    author: "Bhumish Patel",
    readTime: "6 min read",
    featured: true
  },
  {
    slug: "why-your-team-hates-bulky-crms",
    title: "Why Sales Agents Avoid Bulky CRMs (And What to Do About It)",
    excerpt: "Most CRM platforms suffer from excessive bloat, leading teams to revert to basic notes. We analyze how minimal UX design boosts active software adoptions.",
    category: "productivity",
    date: "June 18, 2026",
    author: "Emily Cho",
    readTime: "4 min read",
    featured: false
  },
  {
    slug: "reconciling-sales-data-automations",
    title: "How Automated Log Tracking Boosts Customer Retentions",
    excerpt: "Automatic synchronization of email logs and WhatsApp templates prevents lead stagnation, ensuring clients get followed up with on precise timeline marks.",
    category: "technology",
    date: "May 29, 2026",
    author: "David Vance",
    readTime: "5 min read",
    featured: false
  },
  {
    slug: "integrating-ai-in-sales-followups",
    title: "The Future of AI-Powered Follow-ups in Customer Relationships",
    excerpt: "How generative models and automated messaging rules help sales agents compose contextual responses and schedule meetings in half the time.",
    category: "technology",
    date: "May 12, 2026",
    author: "Sarah Jenkins",
    readTime: "8 min read",
    featured: false
  }
];

export default function BlogClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<"all" | "sales" | "productivity" | "technology">("all");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCat === "all" || post.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const featuredPost = blogPosts.find((p) => p.featured);
  const regularPosts = filteredPosts.filter((p) => !p.featured || selectedCat !== "all" || searchQuery !== "");

  return (
    <div className="relative overflow-hidden bg-background text-foreground">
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

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn direction="up" delay={0.1}>
            <div className="tech-badge mb-4">
              <Sparkles className="h-3.5 w-3.5" /> WAV-CRM Blog
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
              Sales Insights & Product Updates
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-4 text-sm text-muted-foreground">
              Master contact pipelines, scale sales efficiency, and streamline client data flows with guides written by our industry experts.
            </p>
          </FadeIn>
        </div>

        {/* Filters: Search & Categories */}
        <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-border pb-6 mb-12">
          {/* Category Tabs */}
          <div className="flex bg-card rounded-none p-0.5 border border-border self-start sm:self-auto">
            {(["all", "sales", "productivity", "technology"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-none transition-all capitalize cursor-pointer ${
                  selectedCat === cat
                    ? "bg-[#181b25] text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar Input */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-none border border-border bg-background pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
            />
          </div>
        </FadeIn>

        {/* Featured Article Block */}
        {featuredPost && selectedCat === "all" && searchQuery === "" && (
          <section className="mb-16">
            <FadeIn direction="up" delay={0.2}>
              <SpotlightCard className="rounded-none border border-border bg-card overflow-hidden shadow-none grid grid-cols-1 lg:grid-cols-12 text-left">
                {/* Visual Cover Placeholder */}
                <div className="lg:col-span-6 bg-gradient-to-tr from-primary/10 via-primary/5 to-background min-h-[260px] flex items-center justify-center p-8 border-b lg:border-b-0 lg:border-r border-border relative">
                  <span className="absolute top-4 left-4 bg-primary text-black font-extrabold text-[9px] px-2.5 py-1 uppercase tracking-wider rounded-none">
                    Featured
                  </span>
                  <div className="text-center space-y-2">
                    <div className="text-4xl font-extrabold text-primary font-mono">01</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Scale Strategy</div>
                  </div>
                </div>

                {/* Content Details */}
                <div className="lg:col-span-6 p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {featuredPost.date}</span>
                      <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {featuredPost.author}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground hover:text-primary transition-colors uppercase">
                      <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>
                  <div className="mt-8 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-none uppercase border border-primary/20">
                      {featuredPost.category}
                    </span>
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover uppercase tracking-wider"
                    >
                      Read Full Article <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>
          </section>
        )}

        {/* Grid Posts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {regularPosts.map((post) => (
              <motion.div
                layout
                key={post.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full h-full"
              >
                <SpotlightCard className="rounded-none border border-border bg-card overflow-hidden shadow-none flex flex-col justify-between h-full hover:border-primary/40 transition-colors duration-150">
                  {/* Card visual header */}
                  <div className="bg-gradient-to-tr from-border/20 via-primary/5 to-background h-40 flex items-center justify-center p-4 border-b border-border">
                    <div className="text-2xl font-extrabold text-muted-foreground/30 font-mono">WAV</div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col justify-between flex-grow text-left">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-bold text-base text-foreground line-clamp-2 hover:text-primary transition-colors uppercase">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="border-t border-border/50 pt-4 mt-6 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-none uppercase border border-primary/20">
                        {post.category}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-0.5 text-xs font-bold text-primary hover:text-primary-hover uppercase tracking-wider"
                      >
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {/* Fallback Empty State */}
        {filteredPosts.length === 0 && (
          <div className="py-20 border border-dashed border-border rounded-none text-center">
            <p className="text-muted-foreground text-sm font-semibold">No articles match your search parameters.</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCat("all"); }}
              className="mt-4 text-xs text-primary font-bold hover:underline"
            >
              Reset filter queries
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
