"use client";

import Link from "next/link";
import { Globe, Code2, Database, BarChart3, Bot, ArrowRight } from "lucide-react";
import FadeIn from "@/components/animation/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { SpotlightCard, TextReveal } from "@/components/animation/AwwwardsAnim";

const services = [
  {
    icon: Globe,
    eyebrow: "Web",
    title: "Website Development",
    description:
      "Fast, beautiful, SEO-optimized websites that convert visitors into customers. From landing pages to full corporate portals.",
    href: "/services/website-development",
    features: ["Next.js & React", "Mobile-first", "SEO optimized", "CMS integration"],
    accent: "#3b82f6",
  },
  {
    icon: Code2,
    eyebrow: "Custom",
    title: "Custom Software Development",
    description:
      "Tailored software built around your exact business processes. It is scalable, maintainable, and built to grow with you.",
    href: "/services/custom-software-development",
    features: ["Full-stack", "API-first", "Cloud-ready", "Agile delivery"],
    accent: "#a6ff00",
  },
  {
    icon: Database,
    eyebrow: "Kirana ERP",
    title: "WAV Kirana ERP",
    description:
      "AI-powered billing, inventory, and credit ledger for retail stores. Voice billing in 3 seconds, AI OCR bill scanning, and WhatsApp statements.",
    href: "/services/kirana-erp",
    features: ["AI Voice Billing", "AI OCR Scanning", "Credit Ledger", "Barcode POS"],
    accent: "#f97316",
  },
  {
    icon: BarChart3,
    eyebrow: "CRM",
    title: "WAV CRM",
    description:
      "Outbound sales pipeline and lead command center. Ingest Maps scraper CSVs, auto-map columns, and score website health algorithmically.",
    href: "/services/crm-development",
    features: ["CSV Ingestor", "Lead Scoring", "SMTP Outbox Cap", "Kanban Status"],
    accent: "#ffd000",
  },
  {
    icon: Bot,
    eyebrow: "AI",
    title: "AI Automation Solutions",
    description:
      "Intelligent automation workflows that eliminate repetitive work, generate insights, and make your team 10× more productive.",
    href: "/services/ai-automation",
    features: ["Lead AI", "Document AI", "Chatbots", "Predictive analytics"],
    accent: "#14b8a6",
  },
];

export default function ServicesOverview() {
  return (
    <section
      style={{
        backgroundColor: "#181b25",
      }}
      className="section-padding"
    >
      <div className="container-wav">
        {/* Section header */}
        <FadeIn>
          <div style={{ marginBottom: "3.5rem" }}>
            <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
              What We Build
            </div>
            <h2 className="wav-h2" style={{ color: "#f0f2f7", maxWidth: "600px", marginBottom: "1rem", display: "block" }}>
              <TextReveal text="Five core capabilities." delay={0.1} />
              <br />
              <TextReveal text="One integrated partner." delay={0.2} />
            </h2>
            <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "500px", lineHeight: 1.7 }}>
              From your first website to full enterprise software, WAV covers every layer of your digital stack.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          style={{
            display: "grid",
            gap: "1.5rem",
          }}
          className="grid grid-cols-1 md:grid-cols-6"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            const colSpans = [
              "col-span-1 md:col-span-3", // Row 1: Website Development (half width)
              "col-span-1 md:col-span-3", // Row 1: Custom Software Development (half width)
              "col-span-1 md:col-span-2", // Row 2: WAV Kirana ERP (1/3 width)
              "col-span-1 md:col-span-2", // Row 2: CRM Development (1/3 width)
              "col-span-1 md:col-span-2", // Row 2: AI Automation Solutions (1/3 width)
            ];
            
            return (
              <StaggerItem
                key={service.title}
                className={colSpans[i]}
              >
                <SpotlightCard
                  accentColor={service.accent}
                  spotlightRadius={300}
                  className="group flex flex-col gap-4 p-8 border border-[#2a2e3b] h-full"
                  style={{
                    backgroundColor: "#1c202b",
                  }}
                  whileHover={{ 
                    backgroundColor: "#1e2230",
                    borderColor: `${service.accent}60`,
                    y: -6,
                    boxShadow: `0 16px 40px -15px ${service.accent}14`
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                {/* Icon + eyebrow row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div
                    className="transition-all duration-300 group-hover:scale-110 group-hover:rotate-[6deg]"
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
                  <span className="wav-eyebrow" style={{ color: service.accent }}>{service.eyebrow}</span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    fontWeight: 700,
                    fontSize: "1.0625rem",
                    color: "#f0f2f7",
                    letterSpacing: "-0.01em",
                    margin: 0,
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                  {service.description}
                </p>

                {/* Features */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                  {service.features.map((f) => (
                    <span
                      key={f}
                      style={{
                        padding: "3px 8px",
                        border: `1px solid ${service.accent}20`,
                        backgroundColor: `${service.accent}08`,
                        color: service.accent,
                        fontSize: "0.6875rem",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <Link
                  href={service.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    color: service.accent,
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    marginTop: "auto",
                    paddingTop: "0.5rem",
                    borderTop: "1px solid #2a2e3b",
                    transition: "gap 150ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.gap = "0.625rem";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.gap = "0.375rem";
                  }}
                >
                  Learn more <ArrowRight size={14} />
                </Link>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
