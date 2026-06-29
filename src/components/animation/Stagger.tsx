"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

interface StaggerContainerProps extends React.ComponentPropsWithoutRef<typeof motion.div> {
  children: React.ReactNode;
  staggerDelay?: number;
  delay?: number;
  once?: boolean;
  margin?: string;
}

export function StaggerContainer({
  children,
  className,
  style,
  staggerDelay = 0.08,
  delay = 0,
  once = true,
  margin = "-50px",
  ...props
}: StaggerContainerProps) {
  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      variants={variants}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends React.ComponentPropsWithoutRef<typeof motion.div> {
  children: React.ReactNode;
  yOffset?: number;
}

export function StaggerItem({
  children,
  className,
  style,
  yOffset = 20,
  ...props
}: StaggerItemProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      },
    },
  };

  return (
    <motion.div 
      variants={variants} 
      className={className} 
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}
