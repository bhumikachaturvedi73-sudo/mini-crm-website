"use client";

import { Users2, ShieldCheck, Heart, Lightbulb, Sparkles } from "lucide-react";
import { TwitterIcon, LinkedinIcon, GithubIcon } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { SpotlightCard } from "@/components/animation/AwwwardsAnim";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";

const values = [
  { name: "Simplicity First", desc: "We believe business tools should be simple to configure and execute, not complex chore blocks.", icon: Lightbulb },
  { name: "Absolute Security", desc: "Your client registers represent critical business value. We guard them with military-grade encryption.", icon: ShieldCheck },
  { name: "Customer Obsessed", desc: "Our product updates and support loops are shaped directly by what our users need and request.", icon: Heart },
  { name: "Collaborative Unity", desc: "Success is a team sport. Our features foster smooth collaboration across agents and administrators.", icon: Users2 },
];

const team = [
  { name: "Bhumish Patel", role: "Founder & Chief Architect", bio: "Former Lead Systems engineer. Passionate about building minimal design products.", avatar: "BP", tw: "#", li: "#", gh: "#" },
  { name: "Sarah Jenkins", role: "VP of Product Engineering", bio: "Next.js core contributor and frontend specialist. Focuses on seamless responsive layouts.", avatar: "SJ", tw: "#", li: "#", gh: "#" },
  { name: "David Vance", role: "Director of Customer Success", bio: "10+ years managing customer onboarding pipelines. Resolves support tickets within minutes.", avatar: "DV", tw: "#", li: "#", gh: "#" },
  { name: "Emily Cho", role: "Lead UI/UX Designer", bio: "Crafts premium gradients, rounded cards, and responsive micro-animations for interfaces.", avatar: "EC", tw: "#", li: "#", gh: "#" },
];

const milestones = [
  { year: "2023", title: "The Garage Prototype", desc: "WAV-CRM was founded by Bhumish Patel as a micro contact spreadsheet database tool for local retail clients." },
  { year: "2024", title: "Seed Funding & Growth", desc: "Released version 1.0 App Router client, secured $1.5M seed funding, and scaled database registers to 50k+ contacts." },
  { year: "2025", title: "Automated Log Syncing", desc: "Integrated WhatsApp webhook pipelines and automated task triggers, cutting agent manual log times by 5 hours weekly." },
  { year: "2026", title: "Scale to 25k+ Active Users", desc: "WAV-CRM 2.0 is launched, handling over 2.4 million client records securely with AES-256 standards." },
];

export default function AboutClient() {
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

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. Header & Vision */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn direction="up" delay={0.1}>
            <div className="tech-badge mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Our Story
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
              We build tools to grow businesses
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-4 text-sm text-muted-foreground">
              Our mission is to replace bulky, confusing CRM spreadsheets with a clean, lightning-fast workspace that simplifies pipeline tracking.
            </p>
          </FadeIn>
        </div>

        {/* 2. Visual Story Timeline */}
        <section className="mt-20 max-w-4xl mx-auto">
          <FadeIn direction="up">
            <h2 className="text-xl font-bold text-center text-foreground uppercase mb-12">Our Milestones</h2>
          </FadeIn>
          <div className="relative border-l border-border ml-4 md:ml-32">
            {milestones.map((milestone, idx) => (
              <FadeIn direction="left" delay={idx * 0.1} key={idx} className="mb-10 ml-6 relative">
                <span className="absolute -left-10 top-1 h-8 w-8 rounded-none bg-primary text-black font-bold text-xs flex items-center justify-center border-4 border-background">
                  {idx + 1}
                </span>
                <div className="flex flex-col md:flex-row md:items-baseline gap-2">
                  <span className="text-sm font-extrabold text-primary font-mono">{milestone.year}</span>
                  <h3 className="text-lg font-bold text-foreground">{milestone.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">{milestone.desc}</p>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* 3. Core Values Grid */}
        <section className="mt-32 border-t border-border pt-16">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-xl font-bold text-foreground uppercase">Our Core Beliefs</h2>
            <p className="text-xs text-muted-foreground mt-2">
              These values shape every pull request we merge, every layout we construct, and every support ticket we answer.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <StaggerItem key={idx}>
                <SpotlightCard className="p-6 h-full rounded-none border border-border bg-card shadow-none">
                  <div className="h-10 w-10 rounded-none bg-primary/5 text-primary border border-primary/10 flex items-center justify-center mb-4">
                    <val.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-base text-foreground uppercase">{val.name}</h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{val.desc}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 4. Leadership Team Section */}
        <section className="mt-32 border-t border-border pt-16">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-xl font-bold text-foreground uppercase">Meet Our Leadership Team</h2>
            <p className="text-xs text-muted-foreground mt-2">
              The frontend developers, systems engineers, and designers crafting WAV-CRM.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((person, idx) => (
              <StaggerItem key={idx}>
                <SpotlightCard className="rounded-none border border-border bg-card p-6 shadow-none text-center flex flex-col justify-between h-full group">
                  <div>
                    {/* Simulated Avatar photo */}
                    <div className="h-16 w-16 mx-auto rounded-none bg-primary text-black flex items-center justify-center font-bold text-lg shadow-none group-hover:scale-105 transition-transform duration-150">
                      {person.avatar}
                    </div>
                    <h3 className="font-bold text-base text-foreground mt-4">{person.name}</h3>
                    <p className="text-xs text-primary font-medium mt-1">{person.role}</p>
                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{person.bio}</p>
                  </div>

                  <div className="flex justify-center gap-3 border-t border-border/50 pt-4 mt-4">
                    <a href={person.tw} className="text-muted-foreground hover:text-primary transition-colors duration-150" aria-label="Twitter">
                      <TwitterIcon className="h-4 w-4" />
                    </a>
                    <a href={person.li} className="text-muted-foreground hover:text-primary transition-colors duration-150" aria-label="LinkedIn">
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                    <a href={person.gh} className="text-muted-foreground hover:text-primary transition-colors duration-150" aria-label="GitHub">
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </div>
    </div>
  );
}
