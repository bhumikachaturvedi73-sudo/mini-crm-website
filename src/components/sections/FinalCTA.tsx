"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { TextReveal, Magnetic, InteractiveCTAButton } from "@/components/animation/AwwwardsAnim";

export default function FinalCTA() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate position relative to viewport center for the background glow
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      style={{
        backgroundColor: "#151720",
        borderTop: "1px solid #2a2e3b",
        position: "relative",
        overflow: "hidden",
      }}
      className="section-padding"
    >
      {/* Background neon glow */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "800px",
          height: "400px",
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(ellipse, rgba(166,255,0,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wav" style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <FadeIn>
        {/* Eyebrow */}
        <div className="wav-eyebrow" style={{ marginBottom: "1.5rem", color: "#a6ff00" }}>
          Ready to Build?
        </div>

        {/* Headline */}
        <h2
          className="wav-h2"
          style={{
            color: "#f0f2f7",
            maxWidth: "700px",
            margin: "0 auto 1.5rem",
            display: "block"
          }}
        >
          <TextReveal text="Ready to build your next" delay={0.1} />
          <br />
          <span style={{ color: "#a6ff00" }}>
            <TextReveal text="digital product?" delay={0.2} />
          </span>
        </h2>

        <p
          style={{
            color: "#8a93a8",
            fontSize: "1rem",
            lineHeight: 1.7,
            maxWidth: "500px",
            margin: "0 auto 1.5rem",
          }}
        >
          Book a free 30-minute consultation. We'll understand your requirements and show you exactly how we'd build your solution.
        </p>

        <div style={{ marginBottom: "2.5rem" }}>
          <span style={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "6px",
            fontSize: "0.8125rem",
            color: "#ff9100",
            backgroundColor: "rgba(255, 145, 0, 0.1)",
            border: "1px solid rgba(255, 145, 0, 0.2)",
            padding: "4px 12px",
            borderRadius: "4px"
          }}>
            <div style={{ width: "6px", height: "6px", backgroundColor: "#ff9100", borderRadius: "50%", animation: "wav-pulse 2s infinite" }} />
            Limited onboarding slots available this month
          </span>
        </div>

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.25rem", alignItems: "center", marginBottom: "3rem" }}>
          <InteractiveCTAButton href="/contact">
            Book a Free Consultation
            <ArrowRight size={18} />
          </InteractiveCTAButton>
          <a
              href="https://wa.me/919833378348?text=Hi+WAV!+I+want+to+discuss+a+project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wav-secondary"
              style={{ fontSize: "1rem", padding: "13px 31px" }}
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
        </div>

        {/* Trust signals */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "2rem",
            paddingTop: "2rem",
            borderTop: "1px solid #2a2e3b",
          }}
        >
          {[
            "Free consultation with no commitment",
            "Fixed-price projects",
            "Post-launch support included",
          ].map((signal) => (
            <div
              key={signal}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "#525866",
                fontSize: "0.8125rem",
              }}
            >
              <span style={{ color: "#a6ff00", fontSize: "1rem" }}>✓</span>
              {signal}
            </div>
          ))}
        </div>
        </FadeIn>
      </div>
    </section>
  );
}
