"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { SpotlightCard, TextReveal } from "@/components/animation/AwwwardsAnim";
import { CinematicScroll } from "@/components/animation/CinematicScroll";

const steps = [
  {
    label: "Discovery",
    description: "We audit your current setup, interview stakeholders, and map your exact business requirements without assumptions.",
  },
  {
    label: "Planning",
    description: "Architecture design, tech stack selection, timeline, and milestone plan. You approve before a single line is written.",
  },
  {
    label: "Design",
    description: "High-fidelity visual mockups and interactive prototypes. We refine the visual layout and user flows together.",
  },
  {
    label: "Development",
    description: "Our engineers build using Next.js, custom software patterns, and optimized codebases. Weekly demo checkpoints keep us aligned.",
  },
  {
    label: "Deployment",
    description: "Continuous integration pipelines deploy to staging and production. We perform speed audits and security reviews.",
  },
  {
    label: "Support",
    description: "Post-launch support, database backups, uptime monitoring, and iterative feature development as your business grows.",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      style={{ backgroundColor: "#151720", borderTop: "1px solid #2a2e3b", borderBottom: "1px solid #2a2e3b", position: "relative" }}
      className="section-padding"
    >
      {/* Scroll Progress Line */}
      <div 
        className="hidden md:block absolute left-4 lg:left-12 top-0 bottom-0 w-[1px] bg-[#2a2e3b]"
        style={{ zIndex: 0 }}
      >
        <motion.div 
          style={{ height: lineHeight, width: "100%", backgroundColor: "#a6ff00" }} 
        />
      </div>

      <div className="container-wav relative z-10 pl-8 md:pl-16 lg:pl-24">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: "3.5rem" }}>
            <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
              How We Work
            </div>
            <h2 className="wav-h2" style={{ color: "#f0f2f7", marginBottom: "1rem", display: "block" }}>
              <TextReveal text="Six steps from idea" delay={0.1} />
              <br />
              <span style={{ color: "#a6ff00" }}>
                <TextReveal text="to live product." delay={0.2} />
              </span>
            </h2>
            <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "480px", lineHeight: 1.7 }}>
              A structured process that keeps you informed at every stage. There are no black boxes and no surprises.
            </p>
          </div>
        </FadeIn>

        {/* Steps */}
        <StaggerContainer
          style={{
            display: "grid",
            gap: "1.5rem",
          }}
          className="grid grid-cols-1 md:grid-cols-6"
        >
          {steps.map((step, i) => {
            const bentoSpans = [
              "col-span-1 md:col-span-4", // Discovery
              "col-span-1 md:col-span-2", // Planning
              "col-span-1 md:col-span-2", // Design
              "col-span-1 md:col-span-4", // Development
              "col-span-1 md:col-span-3", // Deployment
              "col-span-1 md:col-span-3", // Support
            ];
            const isWide = i === 0 || i === 3;
            
            return (
              <StaggerItem
                key={step.label}
                className={`${bentoSpans[i]} h-full`}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CinematicScroll effect="reveal-up" className="h-full flex flex-col w-full">
                <SpotlightCard
                  accentColor="#a6ff00"
                  spotlightRadius={280}
                  className="group cursor-pointer p-8 border border-[#2a2e3b] h-full flex flex-col justify-between"
                  style={{
                    backgroundColor: "#1c202b",
                  }}
                  whileHover={{ 
                    backgroundColor: "#1e2230",
                    y: -5,
                    borderColor: "rgba(166, 255, 0, 0.4)",
                    boxShadow: "0 16px 40px -15px rgba(0,0,0,0.5)"
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={`flex flex-col ${isWide ? "lg:flex-row lg:items-center lg:gap-8" : ""} gap-4`}>
                    {/* Step number */}
                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: "2.5rem",
                        fontWeight: 900,
                        color: "rgba(166, 255, 0, 0.25)",
                        letterSpacing: "-0.05em",
                        lineHeight: 1,
                        userSelect: "none",
                        flexShrink: 0,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3
                        style={{
                          fontFamily: '"Inter", system-ui, sans-serif',
                          fontWeight: 700,
                          fontSize: "1rem",
                          color: "#f0f2f7",
                          margin: "0 0 0.625rem",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {step.label}
                      </h3>
                      <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Active indicator on hover */}
                  <div
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[#a6ff00] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
                  />
                </SpotlightCard>
                </CinematicScroll>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
