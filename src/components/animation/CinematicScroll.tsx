"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, Variants } from "framer-motion";

interface CinematicScrollProps {
  children: React.ReactNode;
  /** 'parallax' moves at a different speed than scroll. 'fade-scale' scales up and fades in. */
  effect?: "parallax" | "fade-scale" | "reveal-up";
  speed?: number;
  className?: string;
}

export function CinematicScroll({
  children,
  effect = "fade-scale",
  speed = 0.5,
  className = "",
}: CinematicScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], // Maps 0 to 1 as the element passes through the viewport
  });

  // Parallax remains scroll-linked because it depends on scroll speed/direction
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const yParallax = useTransform(smoothProgress, [0, 1], [100 * speed, -100 * speed]);

  // For entrance effects, use intersection observer (whileInView) 
  // so animations execute fully and smoothly once, without getting stuck halfway on slow scroll.
  const revealUpVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 40 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 70,
        damping: 18,
        mass: 0.8,
        duration: 0.8
      } 
    }
  };

  const fadeScaleVariants: Variants = {
    hidden: { 
      opacity: 0, 
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        type: "spring",
        stiffness: 70,
        damping: 18,
        mass: 0.8,
        duration: 0.8
      } 
    }
  };

  if (effect === "parallax") {
    return (
      <motion.div ref={ref} className={className} style={{ y: yParallax }}>
        {children}
      </motion.div>
    );
  }

  if (effect === "reveal-up") {
    return (
      <motion.div
        ref={ref}
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={revealUpVariants}
      >
        {children}
      </motion.div>
    );
  }

  // Default: fade-scale
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeScaleVariants}
    >
      {children}
    </motion.div>
  );
}
