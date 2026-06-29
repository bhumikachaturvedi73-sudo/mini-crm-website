"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Pricing", href: "/pricing" },
  { name: "About Us", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: scrolled ? "var(--navbar-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--navbar-border)" : "1px solid transparent",
        transition: "background-color 300ms ease, border-color 300ms ease, backdrop-filter 300ms ease",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span
              style={{
                fontFamily: '"Inter", system-ui, sans-serif',
                fontWeight: 900,
                fontSize: "1.375rem",
                letterSpacing: "-0.04em",
                color: "var(--foreground)",
                lineHeight: 1,
              }}
            >
              WAV
              <span style={{ color: "var(--primary)" }}>.</span>
            </span>
            <span
              style={{
                fontFamily: '"Inter", system-ui, sans-serif',
                fontWeight: 700,
                fontSize: "0.625rem",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--muted-foreground)",
                lineHeight: 1,
                paddingTop: "2px",
              }}
            >
              CRM
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`nav-link ${isActive ? "text-primary" : ""}`}
                  style={{
                    padding: "8px 12px",
                    color: isActive ? "var(--primary)" : undefined,
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              style={{
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "var(--muted-foreground)",
                textDecoration: "none",
                transition: "color 150ms ease",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--foreground)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--muted-foreground)")}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="btn-wav-primary"
              style={{
                padding: "10px 20px",
                fontSize: "0.8125rem",
              }}
            >
              Start Free Trial
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: "none",
                border: "1px solid var(--border)",
                padding: "8px",
                cursor: "pointer",
                color: "var(--foreground)",
              }}
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              borderBottom: "1px solid var(--border)",
              backgroundColor: "var(--background)",
            }}
            className="md:hidden"
          >
            <div style={{ padding: "8px 16px 16px 16px" }} className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    style={{
                      display: "block",
                      padding: "10px 16px",
                      color: isActive ? "var(--primary)" : "var(--foreground)",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      backgroundColor: isActive ? "rgba(255, 208, 0, 0.05)" : "transparent",
                      borderLeft: isActive ? "2px solid var(--primary)" : "2px solid transparent",
                    }}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginTop: "8px" }} className="flex flex-col gap-2">
                <Link
                  href="/login"
                  style={{
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid var(--border)",
                    padding: "10px",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    textDecoration: "none",
                  }}
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="btn-wav-primary"
                  style={{
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px",
                    fontSize: "0.875rem",
                  }}
                >
                  Start Free Trial
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
