"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useMotionTemplate, Variants } from "framer-motion";

interface SpotlightProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  accentColor?: string;
  spotlightRadius?: number;
  opacity?: number;
  whileHover?: any;
  transition?: any;
  [key: string]: any;
}

export function SpotlightCard({
  children,
  className,
  style,
  accentColor = "#a6ff00",
  spotlightRadius = 320,
  opacity = 0.08,
  whileHover,
  transition,
  ...props
}: SpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden ${className}`}
      style={style}
      whileHover={whileHover}
      transition={transition}
      {...props}
    >
      {/* Radial spotlight follow */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
        style={{
          background: useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${mouseX}px ${mouseY}px, ${accentColor}18, transparent 80%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

// Magnetic element wrapper
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    // 0.35 multiplier for a natural, elastic magnetic pull
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ display: "inline-block" }}
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 120, damping: 15, mass: 0.1 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Character or word-by-word text reveal out of overflow mask
interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
  const words = text.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        duration: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      y: "110%",
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            overflow: "hidden",
            display: "inline-block",
            verticalAlign: "bottom",
            marginRight: "0.22em",
            paddingBottom: "0.05em",
          }}
        >
          <motion.span variants={child} style={{ display: "inline-block" }}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

// Premium Lead-Gen CTA Button with a moving gradient glow and micro-interaction
interface InteractiveCTAButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accentColor?: string;
  href?: string;
}

export function InteractiveCTAButton({
  children,
  className = "",
  onClick,
  accentColor = "#a6ff00",
  href,
}: InteractiveCTAButtonProps) {
  const Component = href ? "a" : "button";
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileTap={{ scale: 0.97 }}
      className={`relative overflow-hidden inline-block ${className}`}
      style={{
        borderRadius: 0,
        border: `1px solid ${accentColor}`,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {/* Sweep overlay */}
      <motion.div
        initial={false}
        animate={{
          scaleX: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#0d0e12",
          transformOrigin: "left center",
          zIndex: 1,
        }}
      />
      {/* Background fill (visible when not hovered) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: accentColor,
          zIndex: 0,
        }}
      />
      <Component
        href={href}
        onClick={onClick}
        className="relative z-20 flex items-center justify-center gap-2 px-8 py-3.5 whitespace-nowrap"
        style={{
          width: "100%",
          height: "100%",
          cursor: "pointer",
          color: hovered ? accentColor : "#000",
          transition: "color 0.3s ease",
        }}
      >
        {children}
      </Component>
    </motion.div>
  );
}
