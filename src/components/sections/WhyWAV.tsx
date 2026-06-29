"use client";

import { Users, Rocket, Clock, Layers, HeartHandshake, TrendingUp } from "lucide-react";
import FadeIn from "@/components/animation/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";
import { SpotlightCard, TextReveal } from "@/components/animation/AwwwardsAnim";
import { NumberTicker } from "@/components/animation/NumberTicker";

const reasons = [
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our developers and designers have built production software across healthcare, retail, education, and finance. We bring real-world patterns to every project.",
    statValue: 5,
    statSuffix: "+",
    statLabel: "Years Exp.",
  },
  {
    icon: Layers,
    title: "Modern Technology Stack",
    description:
      "We use React, Next.js, Node.js, TypeScript, and cloud infrastructure, which is the same stack powering the world's fastest-growing companies.",
    statValue: 6,
    statSuffix: "+",
    statLabel: "Tech stacks",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description:
      "MVP in 4–8 weeks. Full product in 3–4 months. We ship incrementally so you start seeing value from day one, not six months from now.",
    statValue: 4,
    statSuffix: "wk",
    statLabel: "MVP delivery",
  },
  {
    icon: TrendingUp,
    title: "Scalable Solutions",
    description:
      "Every system we build is designed to scale from 10 users to 10,000. Architecture, database design, and cloud deployment are all built for growth.",
    statValue: 10,
    statSuffix: "×",
    statLabel: "Scale-ready",
  },
  {
    icon: HeartHandshake,
    title: "Post-Launch Support",
    description:
      "We don't disappear after launch. Every project includes a dedicated post-launch support period followed by flexible monthly maintenance packages.",
    statValue: 3,
    statSuffix: " mo",
    statLabel: "Support included",
  },
  {
    icon: Rocket,
    title: "End-to-End Ownership",
    description:
      "From strategy to design to development to deployment, we provide one team and one point of contact. No coordination overhead, no finger-pointing.",
    statValue: 1,
    statSuffix: "",
    statLabel: "Point of contact",
  },
];

export default function WhyWAV() {
  return (
    <section
      style={{
        backgroundColor: "#151720",
        borderTop: "1px solid #2a2e3b",
        borderBottom: "1px solid #2a2e3b",
      }}
      className="section-padding"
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
          >
            <div>
              <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
                Why Choose WAV
              </div>
              <h2 className="wav-h2" style={{ color: "#f0f2f7", margin: 0, display: "block" }}>
                <TextReveal text="Built different." delay={0.1} />
                <br />
                <span style={{ color: "#a6ff00" }}>
                  <TextReveal text="Delivered right." delay={0.2} />
                </span>
              </h2>
            </div>
            <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "380px", lineHeight: 1.7, margin: 0 }}>
              There are hundreds of dev shops. Here is why serious businesses choose WAV Digital Solutions as their long-term technology partner.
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
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <StaggerItem
                key={reason.title}
              >
                <SpotlightCard
                  accentColor="#a6ff00"
                  spotlightRadius={280}
                  className="group flex flex-col gap-4 p-7 border border-[#2a2e3b] h-full"
                  style={{
                    backgroundColor: "#1c202b",
                  }}
                  whileHover={{ 
                    borderColor: "rgba(166, 255, 0, 0.45)", 
                    y: -6,
                    boxShadow: "0 12px 30px -10px rgba(166, 255, 0, 0.08)"
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div className="icon-container-lime transition-all duration-300 group-hover:scale-110 group-hover:rotate-[6deg]">
                    <Icon size={18} color="#a6ff00" strokeWidth={1.5} />
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: "1.25rem",
                        fontWeight: 800,
                        color: "#a6ff00",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                      }}
                    >
                      <NumberTicker value={reason.statValue} suffix={reason.statSuffix} delay={i * 0.15 + 0.3} />
                    </div>
                    <div className="wav-eyebrow" style={{ fontSize: "0.5625rem" }}>
                      {reason.statLabel}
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
                  }}
                >
                  {reason.title}
                </h3>

                <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                  {reason.description}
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
  );
}
