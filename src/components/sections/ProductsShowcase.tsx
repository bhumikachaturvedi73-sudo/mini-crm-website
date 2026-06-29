"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import FadeIn from "@/components/animation/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { SpotlightCard, TextReveal, InteractiveCTAButton } from "@/components/animation/AwwwardsAnim";
import { CinematicScroll } from "@/components/animation/CinematicScroll";

const products = [
  {
    tag: "Live Product",
    tagColor: "#35c500",
    name: "WAV CRM",
    subtitle: "Sales & Customer Management Platform",
    description:
      "Outbound sales pipeline and lead command center. Ingest Maps scraper CSVs, auto-map fields, algorithmically score website health, and trigger personalized cold email sequences safely under daily sending caps.",
    features: ["Universal CSV Ingestor", "Algorithmic Lead Scoring", "Outreach Cap Management", "Interactive Kanban Board", "Multi-Channel Templates", "Command Center Analytics"],
    href: "https://crm.wavdigitalsolutions.com",
    external: true,
    cta: "Visit Product",
    accent: "#ffd000",
  },
  {
    tag: "Live Product",
    tagColor: "#35c500",
    name: "WAV Kirana ERP",
    subtitle: "Retail & Inventory Management System",
    description:
      "AI-powered billing, inventory, and credit (Udhaar) ledger for retail stores. Create voice bills in Hinglish in 3 seconds, scan wholesale invoices with AI OCR to auto-update stock, and manage customer credits.",
    features: ["AI Voice Billing (Dukandaar)", "AI OCR Invoice Scanner", "Barcode POS & Auto-Add", "Credit (Udhaar) Book", "WhatsApp Statement Sharing", "Smart Replenishment Sheets"],
    href: "https://kirana.wavdigitalsolutions.com",
    external: true,
    cta: "Visit Product",
    accent: "#f97316",
  },
  {
    tag: "Coming Soon",
    tagColor: "#525866",
    name: "WAV School ERP",
    subtitle: "School Administration Platform",
    description:
      "A comprehensive school management system for student records, attendance, fee management, academic scheduling, and parent communication.",
    features: ["Student Management", "Attendance System", "Fee Collection", "Academic Calendar", "Parent Portal", "Exam & Results"],
    href: "#",
    external: false,
    cta: "Coming Soon",
    accent: "#3b82f6",
    comingSoon: true,
  },
];

export default function ProductsShowcase() {
  return (
    <section
      style={{
        backgroundColor: "#181b25",
        borderTop: "1px solid #2a2e3b",
      }}
      className="section-padding"
    >
      <div className="container-wav">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: "3.5rem" }}>
            <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
              WAV Products
            </div>
            <h2 className="wav-h2" style={{ color: "#f0f2f7", marginBottom: "1rem", display: "block" }}>
              <TextReveal text="Our software products." delay={0.1} />
              <br />
              <TextReveal text="Ready to deploy." delay={0.2} />
            </h2>
            <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "500px", lineHeight: 1.7, margin: 0 }}>
              Beyond custom development, WAV builds and maintains its own SaaS products, purpose-built for real Indian businesses.
            </p>
          </div>
        </FadeIn>

        {/* Products */}
        <StaggerContainer style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {products.map((product) => (
            <StaggerItem
              key={product.name}
            >
              <CinematicScroll effect="reveal-up">
              <SpotlightCard
                accentColor={product.accent}
                spotlightRadius={360}
                className="grid grid-cols-1 lg:grid-cols-2 border border-[#2a2e3b]"
                style={{
                  backgroundColor: "#1c202b",
                  overflow: "hidden",
                }}
                whileHover={product.comingSoon ? {} : { 
                  borderColor: `${product.accent}60`,
                  y: -6,
                  boxShadow: `0 16px 40px -15px ${product.accent}1f`
                }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
              {/* Left: Info */}
              <div
                style={{ padding: "2.5rem" }}
                className="border-b lg:border-b-0 lg:border-r border-[#2a2e3b]"
              >
                {/* Tag */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: product.tagColor,
                      animation: !product.comingSoon ? "wav-pulse 2s ease-in-out infinite" : "none",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: product.tagColor,
                    }}
                  >
                    {product.tag}
                  </span>
                </div>

                {/* Product name */}
                <h3
                  style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    fontWeight: 900,
                    fontSize: "1.75rem",
                    letterSpacing: "-0.04em",
                    color: "#f0f2f7",
                    margin: "0 0 0.25rem 0",
                  }}
                >
                  <span style={{ color: product.accent }}>WAV</span>
                  {" "}
                  {product.name.replace("WAV ", "")}
                </h3>
                <p className="wav-eyebrow" style={{ marginBottom: "1.25rem", color: "#525866" }}>
                  {product.subtitle}
                </p>
                <p style={{ color: "#8a93a8", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                  {product.description}
                </p>

                {/* CTA */}
                {product.comingSoon ? (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "10px 20px",
                      border: "1px solid #2a2e3b",
                      color: "#525866",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                    }}
                  >
                    <Clock size={14} />
                    Coming Soon
                  </div>
                ) : (
                  <InteractiveCTAButton
                    href={product.href}
                    accentColor={product.accent}
                  >
                    {product.cta}
                    <ArrowUpRight size={16} />
                  </InteractiveCTAButton>
                )}
              </div>

              {/* Right: Features */}
              <div
                style={{
                  padding: "2.5rem",
                  backgroundColor: "#181b25",
                }}
              >
                <div className="wav-eyebrow" style={{ marginBottom: "1.25rem" }}>
                  Key Features
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
                    >
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: `${product.accent}10`,
                          border: `1px solid ${product.accent}20`,
                          flexShrink: 0,
                        }}
                      >
                        <Check size={11} color={product.accent} strokeWidth={2.5} />
                      </div>
                      <span style={{ color: "#8a93a8", fontSize: "0.875rem", fontWeight: 500 }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
            </CinematicScroll>
          </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Products page CTA */}
        <FadeIn delay={0.2}>
          <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
            <Link href="/products" className="btn-wav-secondary">
              Explore All Products
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
