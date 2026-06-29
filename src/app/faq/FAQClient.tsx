"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, Search, Sparkles } from "lucide-react";
import FAQAccordion from "@/components/ui/FAQAccordion";
import FadeIn from "@/components/animation/FadeIn";

interface FAQItem {
  question: string;
  answer: string;
  category: "general" | "features" | "billing" | "security";
}

const faqs: FAQItem[] = [
  {
    category: "general",
    question: "What is WAV-CRM and who is it designed for?",
    answer: "WAV-CRM is a simplified yet powerful relationship management tool built specifically for growing startups, small-to-medium businesses, and sales teams who want to organize their pipelines without the heavy overhead and complexity of traditional enterprise software."
  },
  {
    category: "general",
    question: "How long does onboarding take?",
    answer: "You can set up your workspace in under 2 minutes. Our automatic CSV importer mappings and step-by-step guides make transitioning your contacts and deals from Excel sheets instant."
  },
  {
    category: "general",
    question: "Can I use WAV-CRM on my phone?",
    answer: "Yes! WAV-CRM is designed mobile-first, ensuring you can review client history, log task status, and update deal pipelines cleanly from your phone, tablet, or laptop browser without needing a separate app download."
  },
  {
    category: "general",
    question: "Is there support for importing files from other CRMs?",
    answer: "Yes, we support direct migrations from HubSpot, Salesforce, Pipedrive, and standard Excel or CSV sheets. Our customer success team is available to assist you with data mapping for free."
  },
  {
    category: "features",
    question: "How does the automatic email tracking work?",
    answer: "Once you sync your Google Workspace or Outlook email via secure OAuth, WAV-CRM monitors your inbox in the background and attaches client email correspondence directly to their CRM profile timeline."
  },
  {
    category: "features",
    question: "Does WAV-CRM integrate with WhatsApp?",
    answer: "Yes! On our Professional and Enterprise plans, you can link your WhatsApp Business account. This lets you sync conversation histories, trigger automated task follow-ups, and send template messages directly from lead profiles."
  },
  {
    category: "features",
    question: "Can I customize the fields and categories?",
    answer: "Absolutely. You can create custom fields for text, drop-down selections, financial values, dates, and checkmarks. Pipeline stages can also be fully renamed, added, or deleted to match your sales process."
  },
  {
    category: "features",
    question: "How do task alerts and notification schedules work?",
    answer: "You can configure push notification alerts on your web browser and set up automated daily email briefs summarizing overdue deals, meetings, and assigned tasks."
  },
  {
    category: "billing",
    question: "How does the 14-day free trial work?",
    answer: "Sign up with your work email to get instant access to all core Professional plan features for 14 days. We don't ask for a credit card. At the end of the trial, you can choose a plan or cancel with no obligation."
  },
  {
    category: "billing",
    question: "Are there yearly discounts available?",
    answer: "Yes, if you select annual billing, you receive an immediate 20% discount on your subscription. The prices shown reflect that discount."
  },
  {
    category: "billing",
    question: "What is your refund policy?",
    answer: "We offer a 30-day money-back guarantee. If you are not fully satisfied with WAV-CRM, contact our customer success team within 30 days of subscription for a full refund."
  },
  {
    category: "billing",
    question: "Can I cancel my subscription at any time?",
    answer: "Yes, you can cancel your subscription inside your billing dashboard at any time. Your workspace will remain active until the end of your current billing period, and no further charges will apply."
  },
  {
    category: "security",
    question: "Is my customer data secure?",
    answer: "Yes. All data is encrypted in transit and at rest using AES-256 standard encryption. Our hosting infrastructure is ISO 27001 and SOC 2 Type II certified with 24/7 security monitoring."
  },
  {
    category: "security",
    question: "Is WAV-CRM GDPR compliant?",
    answer: "Yes, we are fully GDPR and CCPA compliant. We provide tools to export or permanently delete customer data upon request and process all records in compliance with European privacy standards."
  },
  {
    category: "security",
    question: "Can I set up custom role permissions?",
    answer: "Yes. Our Enterprise plan supports custom Role-Based Access Control (RBAC), allowing you to restrict sensitive financial details or export permissions to specific administrators or managers."
  },
  {
    category: "security",
    question: "How often are database backups performed?",
    answer: "We perform automated incremental database backups every hour, with full backups saved daily to secure, redundant storage facilities across different physical locations."
  }
];

export default function FAQClient() {
  const [activeCategory, setActiveCategory] = useState<"all" | "general" | "features" | "billing" | "security">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              <Sparkles className="h-3.5 w-3.5" /> Frequently Asked Questions
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
              Everything You Need to Know
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-4 text-sm text-muted-foreground">
              Find detailed information about user accounts, data security, billing cycles, and customization features.
            </p>
          </FadeIn>
        </div>

        {/* Filters: Search & Categories */}
        <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-border pb-6 mb-12 max-w-3xl mx-auto">
          {/* Category Tabs */}
          <div className="flex bg-card rounded-none p-0.5 self-start sm:self-auto flex-wrap border border-border">
            {(["all", "general", "features", "billing", "security"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-none transition-all capitalize cursor-pointer ${
                  activeCategory === cat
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
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-none border border-border bg-background pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
            />
          </div>
        </FadeIn>

        {/* Accordion List Container */}
        <div className="max-w-3xl mx-auto min-h-[300px] text-left">
          {filteredFaqs.length > 0 ? (
            <FAQAccordion items={filteredFaqs} />
          ) : (
            <div className="py-20 border border-dashed border-border rounded-none text-center">
              <p className="text-muted-foreground text-sm font-semibold">No questions match your search query.</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="mt-4 text-xs text-primary font-bold hover:underline"
              >
                Reset search filters
              </button>
            </div>
          )}
        </div>

        {/* Still Have Questions Banner */}
        <FadeIn direction="up" className="mt-20 text-center rounded-none bg-card border border-border p-8 md:p-12 max-w-3xl mx-auto relative overflow-hidden">
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "250px",
              height: "250px",
              background: "radial-gradient(circle, rgba(166,255,0,0.04) 0%, transparent 70%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />
          <HelpCircle className="h-10 w-10 text-primary mx-auto mb-4 relative z-10" />
          <h2 className="text-2xl font-bold text-foreground uppercase relative z-10">Still have questions?</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto relative z-10">
            Can't find the answers you're looking for? Reach out to our dedicated support team and we will get back to you within 2 hours.
          </p>
          <div className="mt-6 relative z-10">
            <Link
              href="/contact"
              className="btn-wav-primary"
            >
              Contact Customer Support
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
