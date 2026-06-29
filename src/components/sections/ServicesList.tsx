"use client";

import Link from "next/link";
import { ArrowRight, Globe, Code2, Database, BarChart3, Bot } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    slug: "website-development",
    tagline: "Fast, SEO-optimized websites that convert.",
    description:
      "We build professional websites using Next.js, React, and TypeScript — mobile-first, SEO-ready, and optimized for conversion. From landing pages to full corporate portals.",
    features: ["Next.js & React", "SEO optimized", "Mobile-first", "CMS integration", "Performance 95+", "Google Analytics"],
    accent: "#3b82f6",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    slug: "custom-software-development",
    tagline: "Software built around your exact business.",
    description:
      "Tailored full-stack applications built to your exact requirements. We handle the entire product lifecycle — from architecture to deployment.",
    features: ["Full-stack TypeScript", "REST API design", "Cloud deployment", "Agile sprints", "Unit testing", "Documentation"],
    accent: "#a6ff00",
  },
  {
    icon: Database,
    title: "WAV Kirana ERP",
    slug: "kirana-erp",
    tagline: "AI voice-activated billing and credit ledger system.",
    description:
      "An AI-powered retail management platform. Create voice bills in Hindi or Hinglish in 3 seconds, scan wholesale invoices with AI OCR to update stock instantly, and manage store credits on WhatsApp.",
    features: ["AI Voice Billing (AI Dukandaar)", "AI OCR wholesale bill importer", "Barcode POS & Auto-Add checkouts", "Credit (Udhaar) Book with WhatsApp statements", "Low-stock reorder alerts", "Smart pre-filled replenishment Excel sheets"],
    accent: "#f97316",
  },
  {
    icon: BarChart3,
    title: "CRM Development",
    slug: "crm-development",
    tagline: "Frictionless outbound lead tracking and SMTP delivery.",
    description:
      "High-density sales pipelines built to parse messy Maps scraper CSVs, auto-map columns, prioritize prospects based on website health scores, and queue outbound sequences safely.",
    features: ["Universal CSV Ingestor & Header Mapper", "Fuzzy column mapping database fields", "Geographic normalizer (cities and states)", "Proprietary Lead Scoring Engine", "Outbound SMTP Daily Cap Monitor", "Interactive Kanban drag-and-drop board"],
    accent: "#ffd000",
  },
  {
    icon: Bot,
    title: "AI Automation Solutions",
    slug: "ai-automation",
    tagline: "Eliminate repetitive work. Move 10× faster.",
    description:
      "AI-powered workflows that automate lead qualification, document processing, customer support, and data extraction — so your team focuses on what matters.",
    features: ["Lead AI scoring", "Document extraction", "AI chatbots", "Workflow automation", "Predictive analytics", "LLM integration"],
    accent: "#14b8a6",
  },
];

export default function ServicesList() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <div
            key={service.slug}
            style={{
              border: "1px solid #2a2e3b",
              backgroundColor: "#1c202b",
              display: "grid",
              overflow: "hidden",
              transition: "border-color 200ms ease",
            }}
            className="grid grid-cols-1 lg:grid-cols-2"
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = `${service.accent}40`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#2a2e3b"; }}
          >
            {/* Left */}
            <div
              style={{ padding: "2.5rem" }}
              className="border-b lg:border-b-0 lg:border-r border-[#2a2e3b]"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: `${service.accent}12`,
                    border: `1px solid ${service.accent}25`,
                  }}
                >
                  <Icon size={18} color={service.accent} strokeWidth={1.5} />
                </div>
                <span className="wav-eyebrow" style={{ color: service.accent }}>
                  Service
                </span>
              </div>
              <h2 style={{ fontFamily: '"Inter", system-ui, sans-serif', fontWeight: 800, fontSize: "1.375rem", letterSpacing: "-0.025em", color: "#f0f2f7", margin: "0 0 0.375rem" }}>
                {service.title}
              </h2>
              <p style={{ color: service.accent, fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
                {service.tagline}
              </p>
              <p style={{ color: "#8a93a8", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                {service.description}
              </p>
              <Link
                href={`/services/${service.slug}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "#a6ff00",
                  color: "#000",
                  padding: "10px 20px",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "background-color 150ms ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#8fd900"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#a6ff00"; }}
              >
                Learn More <ArrowRight size={15} />
              </Link>
            </div>

            {/* Right: features */}
            <div style={{ padding: "2.5rem", backgroundColor: "#181b25" }}>
              <div className="wav-eyebrow" style={{ marginBottom: "1.25rem" }}>What's Included</div>
              <div style={{ gap: "0.625rem" }} className="grid grid-cols-1 sm:grid-cols-2">
                {service.features.map((f: string) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: service.accent, fontSize: "0.75rem" }}>▸</span>
                    <span style={{ color: "#8a93a8", fontSize: "0.875rem" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
