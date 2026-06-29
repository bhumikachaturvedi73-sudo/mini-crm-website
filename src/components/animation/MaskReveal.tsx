"use client";

import React from "react";
import { motion } from "framer-motion";

interface MaskRevealProps {
  children: React.ReactNode;
  direction?: "left-to-right" | "top-to-bottom" | "bottom-to-top";
  delay?: number;
  className?: string;
  maskColor?: string;
}

export function MaskReveal({
  children,
  direction = "left-to-right",
  delay = 0,
  className = "",
  maskColor = "#181b25", // Match background by default
}: MaskRevealProps) {
  const maskVariants = {
    hidden: { 
      x: direction === "left-to-right" ? "0%" : 0,
      y: direction === "top-to-bottom" ? "0%" : direction === "bottom-to-top" ? "0%" : 0,
    },
    visible: { 
      x: direction === "left-to-right" ? "100%" : 0,
      y: direction === "top-to-bottom" ? "100%" : direction === "bottom-to-top" ? "-100%" : 0,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay }
    } as any
  };

  const contentVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 }
    } as any
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Content */}
      <motion.div
        variants={contentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
      
      {/* Mask Cover */}
      <motion.div
        variants={maskVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="absolute inset-0 z-10"
        style={{ backgroundColor: maskColor, transformOrigin: "left" }}
      />
    </div>
  );
}
