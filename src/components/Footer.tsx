"use client";

import { useState } from "react";
import Link from "next/link";
import { Rocket, Send } from "lucide-react";
import { TwitterIcon, LinkedinIcon, GithubIcon, FacebookIcon } from "@/components/ui/BrandIcons";

export default function Footer() {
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
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-none bg-primary/10 border border-primary/20 text-primary shadow-none">
                <Rocket className="h-4 w-4" />
              </div>
              <span className="font-extrabold text-base tracking-tighter uppercase">
                <span className="text-primary">WAV</span><span className="text-foreground">-CRM</span>
              </span>
            </Link>
            <p className="text-sm text-muted">
              Streamlining operations, organizing pipelines, and fostering collaboration to scale your business relations with absolute speed.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-muted hover:text-primary transition-colors duration-150" aria-label="Twitter">
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted hover:text-primary transition-colors duration-150" aria-label="LinkedIn">
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted hover:text-primary transition-colors duration-150" aria-label="GitHub">
                <GithubIcon className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted hover:text-primary transition-colors duration-150" aria-label="Facebook">
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Blocks */}
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Product
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/features" className="text-sm text-muted hover:text-primary transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-muted hover:text-primary transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-sm text-muted hover:text-primary transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <span className="text-sm text-muted cursor-pointer hover:text-primary transition-colors">
                    Integrations
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Company
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/about" className="text-sm text-muted hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-sm text-muted hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <span className="text-sm text-muted cursor-pointer hover:text-primary transition-colors">
                    Security
                  </span>
                </li>
                <li>
                  <span className="text-sm text-muted cursor-pointer hover:text-primary transition-colors">
                    Careers
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-4 md:col-span-1">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Subscribe to Newsletter
            </h3>
            <p className="text-sm text-muted">
              Get the latest insights on customer acquisition and management.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
                required
              />
              <button
                type="submit"
                className="flex items-center justify-center rounded-none bg-primary hover:bg-primary-hover p-2.5 text-black transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-accent font-medium mt-1">
                Subscribed successfully! Thank you.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} WAV-CRM. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Security Details</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
