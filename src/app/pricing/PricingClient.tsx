"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import FAQAccordion from "@/components/ui/FAQAccordion";
import FadeIn from "@/components/animation/FadeIn";
import { SpotlightCard, InteractiveCTAButton } from "@/components/animation/AwwwardsAnim";
import { StaggerContainer, StaggerItem } from "@/components/animation/Stagger";

interface PricingPlan {
  name: string;
  desc: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  ctaText: string;
  popular: boolean;
  href: string;
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    desc: "Essential contact organization for micro teams.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    features: [
      "Up to 3 user accounts",
      "1,500 active contacts",
      "1 sales pipeline funnel",
      "Basic email sync logs",
      "Standard CSV import/export",
      "Email support (24h response)"
    ],
    ctaText: "Start Starter Trial",
    popular: false,
    href: "/signup?plan=starter"
  },
  {
    name: "Professional",
    desc: "Complete pipeline automation for scaling teams.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Up to 15 user accounts",
      "10,000 active contacts",
      "Unlimited pipelines",
      "Full two-way Email & WhatsApp log sync",
      "Automated tasks & notifications",
      "Advanced custom fields settings",
      "Shared calendars & booking links",
      "Priority Chat support (2h response)"
    ],
    ctaText: "Start Professional Trial",
    popular: true,
    href: "/signup?plan=professional"
  },
  {
    name: "Enterprise",
    desc: "Robust configuration management for larger groups.",
    monthlyPrice: 99,
    yearlyPrice: 79,
    features: [
      "Unlimited user accounts",
      "Unlimited active contacts",
      "Unlimited pipelines",
      "Custom third-party API integrations",
      "Role-based access permissions levels",
      "Weekly automated reports",
      "Dedicated account manager",
      "24/7 Phone & Zoom support"
    ],
    ctaText: "Start Enterprise Trial",
    popular: false,
    href: "/signup?plan=enterprise"
  }
];

const compareMatrix = [
  { feature: "User Accounts", starter: "Up to 3", professional: "Up to 15", enterprise: "Unlimited" },
  { feature: "Active Contacts", starter: "1,500", professional: "10,000", enterprise: "Unlimited" },
  { feature: "Deals Pipelines", starter: "1 Pipeline", professional: "Unlimited", enterprise: "Unlimited" },
  { feature: "Email Log Sync", starter: "✓ (Manual)", professional: "✓ (Automatic)", enterprise: "✓ (Automatic)" },
  { feature: "WhatsApp Tracking", starter: "✗", professional: "✓ (1 Number)", enterprise: "✓ (Unlimited)" },
  { feature: "Custom Fields", starter: "Up to 5", professional: "Up to 50", enterprise: "Unlimited" },
  { feature: "Role Management", starter: "✗", professional: "✗", enterprise: "✓ (Custom Roles)" },
  { feature: "API Integrations", starter: "✗", professional: "✓ (Pre-built)", enterprise: "✓ (Custom Webhooks)" },
  { feature: "Support Tier", starter: "Email (24h)", starterCheck: true, professional: "Priority Chat (2h)", proCheck: true, enterprise: "Dedicated 24/7 Support", entCheck: true },
];

const pricingFaqs = [
  {
    question: "Can I change my subscription plan later?",
    answer: "Yes, you can upgrade, downgrade, or cancel your subscription plan at any time. When upgrading, the change is instant and prorated. When downgrading, the change takes effect at the end of the billing cycle."
  },
  {
    question: "Do you offer annual discounts?",
    answer: "Absolutely! If you select yearly billing, you receive an immediate 20% discount on your subscription. The prices shown reflect that discount."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a 30-day money-back guarantee. If you are not fully satisfied with WAV-CRM, contact our customer success team within 30 days of subscription for a full refund."
  },
  {
    question: "Will my card be charged when the trial ends?",
    answer: "No! We do not ask for a credit card when starting your free trial. You will only need to input billing details if you decide to keep your workspace active after the 14-day trial period."
  }
];

export default function PricingClient() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Background Grids */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 50% 50% at 50% 10%, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 10%, black, transparent 80%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <FadeIn direction="up" delay={0.1}>
            <div className="tech-badge mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Pricing Options
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
              Simple, Transparent Pricing Plans
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-4 text-sm text-muted-foreground">
              All plans include a 14-day free trial. Pick a plan that fits your current requirements, then scale as you grow.
            </p>
          </FadeIn>

          {/* Toggle Switch */}
          <FadeIn direction="up" delay={0.4} className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-xs font-bold uppercase tracking-wider ${billingPeriod === "monthly" ? "text-foreground" : "text-muted-foreground"}`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
              className="relative inline-flex h-5 w-10 items-center rounded-full bg-primary transition-colors cursor-pointer"
              aria-label="Toggle Billing Period"
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-black transition-transform ${
                  billingPeriod === "yearly" ? "translate-x-5" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${billingPeriod === "yearly" ? "text-foreground" : "text-muted-foreground"}`}>
              Billed Yearly
              <span className="text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-none">
                Save 20%
              </span>
            </span>
          </FadeIn>
        </div>

        {/* Plans Card Deck */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto items-stretch">
          {plans.map((plan) => {
            const price = billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
            return (
              <StaggerItem key={plan.name} className="h-full">
                <SpotlightCard
                  className={`rounded-none border bg-card p-6 flex flex-col justify-between relative h-full transition-all duration-150 ${
                    plan.popular 
                      ? "border-primary shadow-none scale-100 md:scale-[1.03] z-10" 
                      : "border-border"
                  }`}
                  accentColor={plan.popular ? "#a6ff00" : "#2a2e3b"}
                >
                  {plan.popular && (
                    <span className="absolute -top-3.5 left-0 right-0 mx-auto w-32 text-center bg-primary text-black font-extrabold text-[9px] py-1 uppercase tracking-widest">
                      Recommended
                    </span>
                  )}
                  
                  <div className="text-left mt-2">
                    <h3 className="font-extrabold text-xl text-foreground uppercase">{plan.name}</h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{plan.desc}</p>
                    
                    <div className="mt-6 flex items-baseline">
                      <span className="text-4xl font-extrabold text-foreground tracking-tight">${price}</span>
                      <span className="text-xs text-muted-foreground ml-1.5">/ user / month</span>
                    </div>
                    
                    <div className="text-[10px] text-muted-foreground font-semibold mt-1">
                      Billed {billingPeriod === "monthly" ? "monthly" : `annually ($${price * 12}/yr)`}
                    </div>

                    <div className="border-t border-border/60 my-6" />

                    <ul className="space-y-3.5 text-xs text-muted-foreground">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    {plan.popular ? (
                      <InteractiveCTAButton href={plan.href} accentColor="#a6ff00" className="w-full text-xs uppercase tracking-wider">
                        {plan.ctaText}
                      </InteractiveCTAButton>
                    ) : (
                      <Link
                        href={plan.href}
                        className="btn-wav-secondary block w-full text-center"
                        style={{ padding: "12px" }}
                      >
                        {plan.ctaText}
                      </Link>
                    )}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Feature Comparisons Matrix */}
        <section className="mt-28 border-t border-border pt-16 max-w-5xl mx-auto">
          <FadeIn direction="up">
            <h2 className="text-2xl font-bold text-center text-foreground uppercase mb-12">Detailed Feature Matrix</h2>
          </FadeIn>
          
          <FadeIn direction="none" className="w-full overflow-x-auto rounded-none border border-border bg-card">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-sidebar border-b border-border font-bold">
                  <th className="p-4 text-sm uppercase tracking-wide text-foreground">Capabilities Matrix</th>
                  <th className="p-4 text-sm uppercase tracking-wide text-foreground">Starter</th>
                  <th className="p-4 text-sm uppercase tracking-wide text-foreground text-primary">Professional</th>
                  <th className="p-4 text-sm uppercase tracking-wide text-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {compareMatrix.map((row, idx) => (
                  <tr key={idx} className="border-b border-border/40 hover:bg-primary/5 transition-colors">
                    <td className="p-4 font-semibold text-foreground">{row.feature}</td>
                    <td className="p-4 text-muted-foreground">{row.starter}</td>
                    <td className="p-4 font-bold text-primary">{row.professional}</td>
                    <td className="p-4 text-muted-foreground">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FadeIn>
        </section>

        {/* FAQ Accordion */}
        <section className="mt-28 border-t border-border pt-16 max-w-4xl mx-auto">
          <FadeIn direction="up" className="text-center mb-12">
            <span className="wav-eyebrow">HELP DESK</span>
            <h2 className="text-2xl font-bold text-foreground uppercase mt-3">Pricing & FAQ Directory</h2>
          </FadeIn>
          <FadeIn direction="none" className="text-left">
            <FAQAccordion items={pricingFaqs} />
          </FadeIn>
        </section>
      </div>
    </div>
  );
}
