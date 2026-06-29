"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export default function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("faq-accordion", className)}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="faq-item">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "1.25rem 0",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
              }}
            >
              <span
                style={{
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: isOpen ? "#a6ff00" : "#f0f2f7",
                  letterSpacing: "-0.01em",
                  transition: "color 150ms ease",
                  lineHeight: 1.4,
                }}
              >
                {item.question}
              </span>
              <div
                style={{
                  flexShrink: 0,
                  width: "28px",
                  height: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isOpen ? "rgba(166, 255, 0, 0.1)" : "rgba(42, 46, 59, 0.5)",
                  border: `1px solid ${isOpen ? "rgba(166, 255, 0, 0.3)" : "#2a2e3b"}`,
                  transition: "background-color 150ms ease, border-color 150ms ease",
                }}
              >
                {isOpen ? (
                  <Minus size={14} color="#a6ff00" />
                ) : (
                  <Plus size={14} color="#8a93a8" />
                )}
              </div>
            </button>

            {/* Answer — CSS height transition via max-height */}
            <div
              style={{
                maxHeight: isOpen ? "400px" : "0",
                overflow: "hidden",
                transition: "max-height 250ms cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              <p
                style={{
                  color: "#8a93a8",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  paddingBottom: "1.25rem",
                  margin: 0,
                }}
              >
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
