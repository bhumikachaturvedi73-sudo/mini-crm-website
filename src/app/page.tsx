"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { 
  ArrowRight, Sparkles, TrendingUp, Database, ShieldCheck, Zap, Mail, Layers, Cpu, ShieldAlert, Clock
} from "lucide-react";
import DashboardMockup from "@/components/ui/DashboardMockup";
import FAQAccordion from "@/components/ui/FAQAccordion";
import Integrations from "@/components/Integrations";
import { motion, useMotionValue, useMotionTemplate, useTransform, useSpring } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { SpotlightCard, InteractiveCTAButton, TextReveal } from "@/components/animation/AwwwardsAnim";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { NumberTicker } from "@/components/animation/NumberTicker";

const stats = [
  { label: "High Priority Rank", value: "90+ Score", icon: Zap },
  { label: "Leads Processed", value: "2.4M+", icon: Database },
  { label: "SLA Uptime", value: "99.99%", icon: ShieldCheck },
  { label: "Accuracy Target", value: "98% Inbound", icon: TrendingUp },
];

const crmCapabilities = [
  {
    icon: Database,
    title: "Automatic Lead Scoring",
    description: "Prioritize prospects automatically based on website viability. Apply custom bonuses for active domains or penalties for missing outreach details.",
    statValue: 95,
    statSuffix: " pts",
    statLabel: "Base Scoring",
  },
  {
    icon: Mail,
    title: "SMTP Profile Rotation",
    description: "Setup multiple SMTP configurations with custom daily thresholds. Outbox queue engines distribute campaigns safely to avoid spam traps.",
    statValue: 5,
    statSuffix: "+",
    statLabel: "Active Outboxes",
  },
  {
    icon: Layers,
    title: "Dynamic Header Mapper",
    description: "Map scraper columns directly to verified schema fields (Website, Email, Category) without formatting spreadsheets beforehand.",
    statValue: 14,
    statSuffix: " cols",
    statLabel: "Headers Matrix",
  },
  {
    icon: Cpu,
    title: "High-Density Workspace",
    description: "Zero-radius, layout-optimized pipelines tailored for operator speed. Inspect logs, queue campaigns, and track targets.",
    statValue: 2.4,
    statSuffix: "M+",
    statLabel: "Leads Logged",
  },
  {
    icon: ShieldAlert,
    title: "SLA Inbound Accuracy",
    description: "Track conversions, scan active web statuses, and purge corrupted addresses automatically before campaigns launch.",
    statValue: 98,
    statSuffix: "%",
    statLabel: "Win Accuracy",
  },
  {
    icon: Clock,
    title: "Instant Setup Pipeline",
    description: "No bulky SaaS configurations or sales software layers. Register your operator workspace and launch email sequences in under 120 seconds.",
    statValue: 120,
    statSuffix: " s",
    statLabel: "Active Ingest",
  },
];

const homeFaqs = [
  {
    question: "What is WAV: Lead Pipeline and who is it designed for?",
    answer: "WAV: Lead Pipeline (WAV: Outreach) is an operator-first cold email prospecting workspace. It processes raw maps data to score, clean, and queue campaigns for Indian B2B local markets without SaaS bloat."
  },
  {
    question: "How does the Dynamic Header Mapper work?",
    answer: "WAV reads any uploaded CSV headers and presents a mapping UI. You can map custom scraper columns directly to clean database fields (Emails, Website, Rating, Category) instantly."
  },
  {
    question: "What scoring parameters prioritize inbound prospects?",
    answer: "WAV weights leads from 0 to 100. Greenfield nodes (no website) get a 95 base score, ratings >= 4.0 get +3 bonuses, and missing email lists receive a -10 penalty to prioritize high-viability targets."
  },
  {
    question: "How does the system ensure SMTP outbox safety?",
    answer: "You can setup multiple SMTP profiles with daily limits. Outbox queue engines distribute campaigns automatically to prevent domain blacklisting."
  }
];

export default function HomePage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const rawLeftX = useTransform(mouseX, [0, 1920], [-45, 45]);
  const rawLeftY = useTransform(mouseY, [0, 1080], [-45, 45]);
  const leftX = useSpring(rawLeftX, { stiffness: 60, damping: 25 });
  const leftY = useSpring(rawLeftY, { stiffness: 60, damping: 25 });

  const rawRightX = useTransform(mouseX, [0, 1920], [35, -35]);
  const rawRightY = useTransform(mouseY, [0, 1080], [35, -35]);
  const rightX = useSpring(rawRightX, { stiffness: 60, damping: 25 });
  const rightY = useSpring(rawRightY, { stiffness: 60, damping: 25 });

  return (
    <div className="flex flex-col w-full bg-background min-h-screen text-foreground">
      
      {/* 1. HERO SECTION */}
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        style={{
          position: "relative",
          minHeight: "80vh",
          overflow: "hidden",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, #151922 0%, #181b25 100%)",
          paddingTop: "7rem",
          paddingBottom: "7rem",
        }}
        className="group/hero flex items-center justify-center border-b border-border text-center"
      >
        {/* Mouse follow spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/hero:opacity-100"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255, 208, 0, 0.03), transparent 80%)`,
            zIndex: 2,
          }}
        />

        {/* Technical grid background */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, black 20%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Ambient Top Glow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "400px",
            background: "radial-gradient(circle, rgba(255,208,0,0.05) 0%, transparent 60%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Left Floating Planet Parallax Element (Gold Accent) */}
        <motion.div
          style={{
            position: "absolute",
            left: "6%",
            top: "25%",
            x: leftX,
            y: leftY,
            zIndex: 1,
            pointerEvents: "none",
          }}
          className="hidden xl:block"
        >
          <motion.div
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(255, 208, 0, 0.08) 80%, rgba(0, 0, 0, 0.5) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.05), inset -5px -5px 15px rgba(255, 208, 0, 0.15)",
              backdropFilter: "blur(4px)",
              transformStyle: "preserve-3d",
            }}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Saturn-like Tech Ring */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) rotateX(75deg) rotateY(15deg)",
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                border: "1px dashed rgba(255, 208, 0, 0.25)",
                boxShadow: "0 0 10px rgba(255, 208, 0, 0.08)",
              }}
            />
            {/* Core glow */}
            <div
              style={{
                position: "absolute",
                inset: "25%",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(255, 208, 0, 0.4) 0%, transparent 70%)",
                filter: "blur(2px)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Right Floating Planet Parallax Element (Gold Accent) */}
        <motion.div
          style={{
            position: "absolute",
            right: "6%",
            top: "38%",
            x: rightX,
            y: rightY,
            zIndex: 1,
            pointerEvents: "none",
          }}
          className="hidden xl:block"
        >
          <motion.div
            style={{
              width: "115px",
              height: "115px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(255, 208, 0, 0.08) 80%, rgba(0, 0, 0, 0.5) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 25px 45px rgba(0,0,0,0.4), inset 0 0 25px rgba(255,255,255,0.05), inset -5px -5px 15px rgba(255, 208, 0, 0.15)",
              backdropFilter: "blur(4px)",
              transformStyle: "preserve-3d",
            }}
            animate={{
              y: [0, 18, 0],
              rotate: [360, 0],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Inner Tilted Tech Ring */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) rotateX(65deg) rotateY(-20deg)",
                width: "175px",
                height: "175px",
                borderRadius: "50%",
                border: "1px solid rgba(255, 208, 0, 0.25)",
                boxShadow: "0 0 10px rgba(255, 208, 0, 0.08)",
              }}
            />
            {/* Core glow */}
            <div
              style={{
                position: "absolute",
                inset: "25%",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(255, 208, 0, 0.4) 0%, transparent 70%)",
                filter: "blur(2px)",
              }}
            />
          </motion.div>
        </motion.div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
          <FadeIn direction="up" delay={0.1}>
            <div className="tech-badge mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>WAV: CRM — Lead Pipeline System</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl md:text-6xl leading-none uppercase max-w-3xl">
              Prospecting Control <br />
              <span className="text-primary">With Absolute Speed</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="mt-6 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
              A high-density cold email pipeline command center. Ingest scraped map leads, map custom headers dynamically, and run intelligent queue outreach.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.4} className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-wav-primary"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="btn-wav-secondary"
            >
              Book Product Demo
            </Link>
          </FadeIn>

          <FadeIn direction="up" delay={0.5} className="mt-10 flex flex-col gap-2">
            <span className="wav-eyebrow">VERIFIED OPERATOR NODES</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 opacity-50 font-mono text-xs font-bold tracking-widest text-muted-foreground">
              <span>MUMBAI.SYS</span>
              <span>DELHI.PROSPECT</span>
              <span>BLR.OUTPOST</span>
              <span>HYD.NODE</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. LIVE INTERACTION FUNNEL SECTION */}
      <section className="py-12 bg-background relative px-4">
        <div className="mx-auto max-w-7xl">
          <DashboardMockup />
        </div>
      </section>

      {/* 3. PERFORMANCE STATS SECTION */}
      <section className="py-16 bg-sidebar border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <StaggerItem key={idx}>
                <SpotlightCard className="flex flex-col items-center text-center p-6 bg-card border border-border">
                  <div className="flex h-12 w-12 items-center justify-center rounded-none bg-primary/5 text-primary border border-primary/10 mb-4">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <span className="wav-stat-display">{stat.value}</span>
                  <span className="wav-eyebrow mt-2">{stat.label}</span>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. CRM CORE FEATURES (WHY CHOOSE CRM STYLE WITH NEW SLOGAN) */}
      <section
        style={{
          backgroundColor: "#151720",
          borderTop: "1px solid #2a2e3b",
          borderBottom: "1px solid #2a2e3b",
        }}
        className="py-20"
      >
        <div className="container-wav">
          {/* Header */}
          <FadeIn>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "2rem",
                marginBottom: "3.5rem",
              }}
              className="text-left"
            >
              <div>
                <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "var(--primary)" }}>
                  Why Choose WAV-CRM
                </div>
                <h2 className="wav-h2" style={{ color: "#f0f2f7", margin: 0, display: "block" }}>
                  <TextReveal text="Prospect faster." delay={0.1} />
                  <br />
                  <span style={{ color: "var(--primary)" }}>
                    <TextReveal text="Convert smarter." delay={0.2} />
                  </span>
                </h2>
              </div>
              <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "380px", lineHeight: 1.7, margin: 0 }}>
                A custom sales environment configured for speed. Review the core capabilities that make WAV the optimal B2B prospecting center.
              </p>
            </div>
          </FadeIn>

          {/* Grid */}
          <StaggerContainer
            style={{
              display: "grid",
              gap: "1.5rem",
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          >
            {crmCapabilities.map((capability, i) => {
              const Icon = capability.icon;
              return (
                <StaggerItem key={capability.title}>
                  <SpotlightCard
                    accentColor="var(--primary)"
                    spotlightRadius={280}
                    className="group flex flex-col gap-4 p-7 border border-[#2a2e3b] h-full relative"
                    style={{
                      backgroundColor: "#1c202b",
                    }}
                    whileHover={{ 
                      borderColor: "rgba(255, 208, 0, 0.45)", 
                      y: -6,
                      boxShadow: "0 12px 30px -10px rgba(255, 208, 0, 0.08)"
                    }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Top row */}
                    <div style={{ display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "space-between" }}>
                      <div className="icon-container-lime transition-all duration-300 group-hover:scale-110 group-hover:rotate-[6deg]">
                        <Icon size={18} color="var(--primary)" strokeWidth={1.5} />
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          style={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: "1.25rem",
                            fontWeight: 800,
                            color: "var(--primary)",
                            letterSpacing: "-0.03em",
                            lineHeight: 1,
                          }}
                        >
                          <NumberTicker value={capability.statValue} suffix={capability.statSuffix} delay={i * 0.15 + 0.3} />
                        </div>
                        <div className="wav-eyebrow" style={{ fontSize: "0.5625rem" }}>
                          {capability.statLabel}
                        </div>
                      </div>
                    </div>

                    <h3
                      style={{
                        fontFamily: '"Inter", system-ui, sans-serif',
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: "#f0f2f7",
                        margin: 0,
                        letterSpacing: "-0.01em",
                        textAlign: "left",
                      }}
                    >
                      {capability.title}
                    </h3>

                    <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.65, margin: 0, textAlign: "left" }}>
                      {capability.description}
                    </p>

                    {/* Index */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "1.25rem",
                        right: "1.25rem",
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: "0.625rem",
                        color: "#2a2e3b",
                        fontWeight: 700,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. SYSTEM INTEGRATIONS */}
      <Integrations />

      {/* 6. FAQS ACCORDION */}
      <section className="py-20 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="wav-eyebrow">SUPPORT DIRECTORY</span>
            <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase mt-3">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
              Review basic specs, database imports, and system support terms.
            </p>
          </div>
          <div className="max-w-4xl mx-auto text-left">
            <FAQAccordion items={homeFaqs} />
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-hover transition-colors"
            >
              Browse complete FAQ directory <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. ACTION TRIGGER BANNER */}
      <section className="relative py-20 bg-background overflow-hidden px-4">
        <div className="mx-auto max-w-5xl rounded-none bg-card border border-border p-8 md:p-12 text-center text-foreground relative shadow-none">
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "300px",
              height: "300px",
              background: "radial-gradient(circle, rgba(255, 208, 0, 0.05) 0%, transparent 70%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="wav-eyebrow">GET STARTED</span>
            <h2 className="text-3xl font-black tracking-tighter uppercase text-foreground mt-3">
              Deploy Your Lead Pipeline Today
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Deploy your WAV: Outreach instance in 120 seconds. Ingest prospect registers, run SMTP email sequences, and inspect delivery stats.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <InteractiveCTAButton href="/signup" accentColor="var(--primary)" className="text-xs uppercase tracking-wider">
                Start Free Trial
              </InteractiveCTAButton>
              <Link
                href="/contact"
                className="btn-wav-secondary"
                style={{ padding: "14px 28px" }}
              >
                Schedule System Demo
              </Link>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-6">
              Instant activation — 14-day evaluation period
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
