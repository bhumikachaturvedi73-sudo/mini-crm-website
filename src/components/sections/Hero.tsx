"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { motion, useMotionValue, useMotionTemplate, useTransform, useSpring } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { Magnetic, TextReveal, InteractiveCTAButton } from "@/components/animation/AwwwardsAnim";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  // Subtle parallax translation based on mouse coordinates
  const rawLeftX = useTransform(mouseX, [0, 1920], [-45, 45]);
  const rawLeftY = useTransform(mouseY, [0, 1080], [-45, 45]);
  const rawRightX = useTransform(mouseX, [0, 1920], [35, -35]);
  const rawRightY = useTransform(mouseY, [0, 1080], [35, -35]);

  // Smooth spring physics for fluid movement
  const leftX = useSpring(rawLeftX, { stiffness: 60, damping: 25 });
  const leftY = useSpring(rawLeftY, { stiffness: 60, damping: 25 });
  const rightX = useSpring(rawRightX, { stiffness: 60, damping: 25 });
  const rightY = useSpring(rawRightY, { stiffness: 60, damping: 25 });

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "85vh",
        overflow: "hidden",
        backgroundColor: "#181b25",
        background: "radial-gradient(ellipse 80% 60% at 50% 0%, #151922 0%, #181b25 100%)",
        paddingTop: "8rem",
        paddingBottom: "6rem",
      }}
      className="group/hero"
    >
      {/* Mouse follow radial spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/hero:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(166, 255, 0, 0.04), transparent 80%)`,
          zIndex: 2,
        }}
      />

      {/* Subtle grid */}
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

      {/* Top ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "500px",
          background: "radial-gradient(circle, rgba(166,255,0,0.06) 0%, transparent 60%)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ──── Left Floating 3D Tech Asset (Interactive Parallax) ──── */}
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
            background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(166, 255, 0, 0.08) 80%, rgba(0, 0, 0, 0.5) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.05), inset -5px -5px 15px rgba(166, 255, 0, 0.15)",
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
              border: "1px dashed rgba(166, 255, 0, 0.25)",
              boxShadow: "0 0 10px rgba(166, 255, 0, 0.08)",
            }}
          />
          {/* Core glow */}
          <div
            style={{
              position: "absolute",
              inset: "25%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(166, 255, 0, 0.4) 0%, transparent 70%)",
              filter: "blur(2px)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* ──── Right Floating 3D Tech Asset (Interactive Parallax) ──── */}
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
            background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(59, 130, 246, 0.08) 80%, rgba(0, 0, 0, 0.5) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 25px 45px rgba(0,0,0,0.4), inset 0 0 25px rgba(255,255,255,0.05), inset -5px -5px 15px rgba(59, 130, 246, 0.15)",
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
              border: "1px solid rgba(59, 130, 246, 0.25)",
              boxShadow: "0 0 10px rgba(59, 130, 246, 0.08)",
            }}
          />
          {/* Core glow */}
          <div
            style={{
              position: "absolute",
              inset: "25%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
              filter: "blur(2px)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* ──── Text Content ──── */}
      <div className="container-wav" style={{ position: "relative", zIndex: 10, width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: "820px", margin: "0 auto" }}>

          {/* Eyebrow */}
          <FadeIn viewTrigger={false} delay={0.05}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "5px 14px",
                border: "1px solid rgba(166, 255, 0, 0.2)",
                backgroundColor: "rgba(166, 255, 0, 0.04)",
                marginBottom: "2rem",
              }}
            >
              <span style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                backgroundColor: "#a6ff00",
                boxShadow: "0 0 6px #a6ff00",
                animation: "wav-pulse 2s infinite",
              }} />
              <span className="wav-eyebrow" style={{ color: "#a6ff00", fontSize: "0.625rem", letterSpacing: "0.1em", fontWeight: 700 }}>
                SOFTWARE DEVELOPMENT &amp; DIGITAL TRANSFORMATION
              </span>
            </div>
          </FadeIn>

          {/* Headline */}
          <h1
            className="wav-h1"
            style={{
              color: "#f0f2f7",
              marginBottom: "1.25rem",
              fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
              lineHeight: 1.15,
              fontWeight: 800,
              letterSpacing: "-0.025em",
            }}
          >
            <TextReveal text="Build Faster." delay={0.1} />
            <br />
            <TextReveal text="Scale Smarter." delay={0.2} />
            <br />
            <span className="wav-underline" style={{ color: "#a6ff00" }}>
              <TextReveal text="Grow with WAV." delay={0.3} />
            </span>
          </h1>

          {/* Subtitle */}
          <FadeIn viewTrigger={false} delay={0.45}>
            <p
              style={{
                color: "#8a93a8",
                fontSize: "1.18rem",
                lineHeight: 1.7,
                maxWidth: "620px",
                margin: "0 auto 2.5rem auto",
              }}
            >
              We build custom websites, ERP systems, CRM platforms, and AI automation 
              built to accelerate your business growth from day one.
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn viewTrigger={false} delay={0.55}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center", justifyContent: "center" }}>
              <InteractiveCTAButton href="/contact">
                Get Free Consultation
                <ArrowRight size={15} />
              </InteractiveCTAButton>
              <Link href="/portfolio" className="btn-wav-secondary" style={{ fontSize: "0.8125rem", padding: "11px 22px" }}>
                  <Globe size={14} />
                  View Our Work
                </Link>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
