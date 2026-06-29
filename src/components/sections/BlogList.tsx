"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function BlogList({ articles }: { articles: any[] }) {
  return (
    <div
      style={{
        display: "grid",
        gap: "1.5rem",
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    >
      {articles.map((article) => (
        <Link
          key={article.slug}
          href={`/blog/${article.slug}`}
          style={{
            backgroundColor: "#1c202b",
            border: "1px solid #2a2e3b",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            textDecoration: "none",
            transition: "border-color 200ms ease, transform 200ms ease, background-color 200ms ease",
            minHeight: "340px",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = `${article.accent}50`;
            el.style.transform = "translateY(-4px)";
            el.style.backgroundColor = "#1e2230";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "#2a2e3b";
            el.style.transform = "translateY(0)";
            el.style.backgroundColor = "#1c202b";
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Tag & Date */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
              <span
                style={{
                  padding: "3px 8px",
                  border: `1px solid ${article.accent}25`,
                  backgroundColor: `${article.accent}10`,
                  color: article.accent,
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {article.category}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", color: "#525866", fontSize: "0.75rem", fontFamily: '"JetBrains Mono", monospace' }}>
                <Calendar size={11} />
                {article.date}
              </div>
            </div>

            {/* Title & Excerpt */}
            <div>
              <h3
                style={{
                  fontFamily: '"Inter", system-ui, sans-serif',
                  fontWeight: 700,
                  fontSize: "1.125rem",
                  letterSpacing: "-0.015em",
                  color: "#f0f2f7",
                  margin: "0 0 0.75rem",
                  lineHeight: 1.4,
                }}
              >
                {article.title}
              </h3>
              <p style={{ color: "#8a93a8", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                {article.excerpt}
              </p>
            </div>
          </div>

          {/* Footer: Read Time & CTA */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "1.5rem",
            paddingTop: "1rem",
            borderTop: "1px solid #2a2e3b",
            color: "#525866",
            fontSize: "0.75rem",
            fontFamily: '"JetBrains Mono", monospace'
          }}>
            <span>{article.readTime}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", color: article.accent, fontWeight: 700 }}>
              Read Article <ArrowRight size={12} />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
