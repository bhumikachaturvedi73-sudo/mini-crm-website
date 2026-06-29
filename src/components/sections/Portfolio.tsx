"use client";

import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import FadeIn from "@/components/animation/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { SpotlightCard, TextReveal } from "@/components/animation/AwwwardsAnim";
import { CinematicScroll } from "@/components/animation/CinematicScroll";

const projects = [
  {
    title: "Avani Physio Care",
    client: "Dr. Kruttika Suryavanshi",
    industry: "Healthcare / Physiotherapy",
    url: "https://avaniphysiocare.in",
    description:
      "Full Next.js marketing website for a home-visit physiotherapy practice in Thane, Mumbai. Features online consultation booking, SEO-optimized service pages, schema markup, and Google Analytics integration.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Google Analytics", "Vercel"],
    outcomes: ["Google-indexed within 48 hours", "Lighthouse score 98/100 performance", "Full technical SEO implementation", "Book Now integration"],
    accent: "#35c500",
  },
  {
    title: "WAV CRM",
    client: "WAV Digital Solutions",
    industry: "SaaS / B2B Software",
    url: "https://crm.wavdigitalsolutions.com",
    description:
      "Outbound sales pipeline and lead command center. Automates lead CSV imports, fuzzy column mapping, address normalization, website quality scoring, and SMTP daily cap-safe email sequencing.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Neon", "TypeScript", "Recharts"],
    outcomes: ["CSV Fuzzy Header Mapping Ingestor", "Proprietary 10-100 Lead Scoring Engine", "SMTP Cap-safe Outbound Center Queue", "Interactive Kanban Deal Board"],
    accent: "#ffd000",
  },
  {
    title: "WAV Kirana ERP",
    client: "WAV Digital Solutions",
    industry: "Retail / ERP Software",
    url: "https://kirana.wavdigitalsolutions.com",
    description:
      "AI-powered billing, inventory, and credit (Udhaar) ledger system for Indian retail shops. Integrates Gemini voice billing (AI Dukandaar), invoice scanner OCR, barcode scanning, and WhatsApp credit statement reminders.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Supabase Functions", "TypeScript", "Recharts"],
    outcomes: ["Gemini Hinglish Voice Billing (3-second bills)", "Supabase AI OCR wholesale bill scan-import", "Automated partial-payment Udhaar ledger tracking", "WhatsApp itemized statement sharing pipeline"],
    accent: "#f97316",
  },
];

export default function Portfolio() {
  return (
    <section
      style={{ backgroundColor: "#181b25", borderTop: "1px solid #2a2e3b" }}
      className="section-padding"
    >
      <div className="container-wav">
        {/* Header */}
        <FadeIn>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", marginBottom: "3.5rem" }}>
            <div>
              <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
                Our Work
              </div>
              <h2 className="wav-h2" style={{ color: "#f0f2f7", margin: 0, display: "block" }}>
                <TextReveal text="Real projects." delay={0.1} />
                <br />
                <span style={{ color: "#a6ff00" }}>
                  <TextReveal text="Proven outcomes." delay={0.2} />
                </span>
              </h2>
            </div>
            <Link href="/portfolio" className="btn-wav-secondary">
              View All Projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>

        {/* Projects */}
        <StaggerContainer style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {projects.map((project) => (
            <StaggerItem
              key={project.title}
            >
              <CinematicScroll effect="reveal-up">
              <SpotlightCard
                accentColor={project.accent}
                spotlightRadius={360}
                className="border border-[#2a2e3b]"
                style={{
                  backgroundColor: "#1c202b",
                  overflow: "hidden",
                }}
                whileHover={{ 
                  borderColor: `${project.accent}60`,
                  y: -6,
                  boxShadow: `0 16px 40px -15px ${project.accent}1f`
                }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
              {/* Top bar */}
              <div
                style={{
                  padding: "0.625rem 1.75rem",
                  backgroundColor: "#151720",
                  borderBottom: "1px solid #2a2e3b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: project.accent,
                      animation: "wav-pulse 2s ease-in-out infinite",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: project.accent,
                    }}
                  >
                    {project.industry}
                  </span>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    color: "#8a93a8",
                    fontSize: "0.75rem",
                    textDecoration: "none",
                    transition: "color 150ms ease",
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = project.accent; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#8a93a8"; }}
                >
                  {project.url.replace("https://", "")}
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* Content */}
              <div
                style={{
                  gap: 0,
                }}
                className="grid grid-cols-1 lg:grid-cols-2"
              >
                {/* Left */}
                <div
                  style={{ padding: "2rem" }}
                  className="border-b lg:border-b-0 lg:border-r border-[#2a2e3b]"
                >
                  <h3
                    style={{
                      fontFamily: '"Inter", system-ui, sans-serif',
                      fontWeight: 800,
                      fontSize: "1.25rem",
                      letterSpacing: "-0.025em",
                      color: "#f0f2f7",
                      margin: "0 0 0.375rem",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#525866" }}>
                    Client: {project.client}
                  </p>
                  <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    {project.description}
                  </p>
                  {/* Tech tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "3px 8px",
                          border: "1px solid #2a2e3b",
                          backgroundColor: "#181b25",
                          color: "#525866",
                          fontSize: "0.6875rem",
                          fontFamily: '"JetBrains Mono", monospace',
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right — outcomes */}
                <div style={{ padding: "2rem", backgroundColor: "#181b25" }}>
                  <div className="wav-eyebrow" style={{ marginBottom: "1.25rem" }}>
                    {project.client.includes("WAV Digital Solutions") ? "Core Capabilities" : "Project Outcomes"}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                    {project.outcomes.map((outcome, i) => (
                      <div key={outcome} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                        <span
                          style={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: "0.625rem",
                            fontWeight: 700,
                            color: project.accent,
                            marginTop: "2px",
                            flexShrink: 0,
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.5 }}>
                          {outcome}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
            </CinematicScroll>
          </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
