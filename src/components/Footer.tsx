"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQs", href: "/faq" },
  { label: "Integrations", href: "/features#integrations" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Security", href: "/security" },
  { label: "Careers", href: "/careers" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      style={{
        backgroundColor: "#151720",
        borderTop: "1px solid #2a2e3b",
      }}
    >
      {/* Main footer grid */}
      <div className="container-wav" style={{ paddingTop: "4rem", paddingBottom: "3rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
          }}
        >
          {/* Brand column */}
          <div style={{ gridColumn: "span 1" }}>
            <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
              <span
                style={{
                  fontFamily: '"Inter", system-ui, sans-serif',
                  fontWeight: 900,
                  fontSize: "1.375rem",
                  letterSpacing: "-0.04em",
                  color: "#f0f2f7",
                  lineHeight: 1,
                }}
              >
                WAV<span style={{ color: "#a6ff00" }}>.</span>
              </span>
              <span
                style={{
                  fontFamily: '"Inter", system-ui, sans-serif',
                  fontWeight: 700,
                  fontSize: "0.625rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#8a93a8",
                  lineHeight: 1,
                  paddingTop: "2px",
                }}
              >
                CRM
              </span>
            </Link>
            <p style={{ color: "#8a93a8", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: "1.5rem", maxWidth: "260px" }}>
              Streamlining operations, organizing pipelines, and fostering collaboration to scale your business relations with absolute speed.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <a
                href="tel:+919833378348"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#8a93a8", fontSize: "0.8125rem", textDecoration: "none" }}
              >
                <Phone size={14} color="#a6ff00" />
                +91 98333 78348
              </a>
              <a
                href="mailto:support@wav-crm.io"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#8a93a8", fontSize: "0.8125rem", textDecoration: "none" }}
              >
                <Mail size={14} color="#a6ff00" />
                support@wav-crm.io
              </a>
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#8a93a8", fontSize: "0.8125rem" }}>
                <MapPin size={14} color="#a6ff00" />
                India
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="wav-eyebrow" style={{ marginBottom: "1rem" }}>Product</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {productLinks.map((p) => (
                <li key={p.label}>
                  <Link
                    href={p.href}
                    style={{
                      color: "#8a93a8",
                      fontSize: "0.8125rem",
                      textDecoration: "none",
                      transition: "color 150ms ease",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#a6ff00")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#8a93a8")}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="wav-eyebrow" style={{ marginBottom: "1rem" }}>Company</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {companyLinks.map((c) => (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    style={{
                      color: "#8a93a8",
                      fontSize: "0.8125rem",
                      textDecoration: "none",
                      transition: "color 150ms ease",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#a6ff00")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#8a93a8")}
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            <h3 className="wav-eyebrow">Subscribe</h3>
            <p style={{ color: "#8a93a8", fontSize: "0.8125rem", lineHeight: 1.6, margin: 0 }}>
              Get the latest insights on customer acquisition and pipeline optimization.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  borderRadius: 0,
                  border: "1px solid var(--border)",
                  backgroundColor: "var(--background)",
                  padding: "8px 12px",
                  fontSize: "0.8125rem",
                  outline: "none",
                  color: "var(--foreground)",
                }}
                required
              />
              <button
                type="submit"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 0,
                  backgroundColor: "var(--primary)",
                  border: "1px solid var(--primary)",
                  padding: "8px 12px",
                  cursor: "pointer",
                  color: "var(--primary-foreground)",
                  transition: "background-color 150ms ease",
                }}
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </form>
            {subscribed && (
              <p style={{ fontSize: "0.75rem", color: "var(--accent)", fontWeight: 500, margin: 0 }}>
                Subscribed successfully! Thank you.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid #2a2e3b",
          padding: "1.25rem 0",
        }}
      >
        <div
          className="container-wav"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <p style={{ color: "#525866", fontSize: "0.75rem", margin: 0 }}>
            © {currentYear} WAV. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {legalLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                style={{ color: "#525866", fontSize: "0.75rem", textDecoration: "none" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#8a93a8")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#525866")}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
