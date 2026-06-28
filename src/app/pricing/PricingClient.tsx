"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, HelpCircle, X, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Accordion from "@/components/ui/Accordion";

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
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="tech-badge mb-4"
        >
          <Sparkles className="h-3.5 w-3.5" /> Pricing Options
        </motion.div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
          Simple, Transparent Pricing Plans
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          All plans include a 14-day free trial. Pick a plan that fits your current requirements, then scale as you grow.
        </p>

        {/* Toggle Switch */}
        <div className="mt-10 flex items-center justify-center gap-4">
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
                billingPeriod === "yearly" ? "translate-x-5.5" : "translate-x-1"
              }`}
            />
          </button>
          <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${billingPeriod === "yearly" ? "text-foreground" : "text-muted-foreground"}`}>
            Billed Yearly
            <span className="text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-none">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Plans Card Deck */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto items-stretch">
        {plans.map((plan) => {
          const price = billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
          return (
            <div
              key={plan.name}
              className={`rounded-none border bg-card p-6 flex flex-col justify-between relative transition-all duration-150 ${
                plan.popular 
                  ? "border-primary shadow-none scale-100 md:scale-[1.03] z-10" 
                  : "border-border"
              }`}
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
                <Link
                  href={plan.href}
                  className={`flex w-full items-center justify-center rounded-none py-3 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                    plan.popular
                      ? "bg-primary hover:bg-primary-hover text-black shadow-none"
                      : "border border-border bg-background hover:bg-border/20 text-foreground"
                  }`}
                >
                  {plan.ctaText}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Matrix */}
      <div className="mt-24 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-center text-foreground uppercase mb-8">Compare Plan Features</h2>
        <div className="overflow-x-auto rounded-none border border-border bg-card shadow-none">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-border/20 border-b border-border/80 font-bold">
                <th className="p-4 w-2/5">Feature Details</th>
                <th className="p-4 text-center">Starter</th>
                <th className="p-4 text-center">Professional</th>
                <th className="p-4 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {compareMatrix.map((row, idx) => (
                <tr key={idx} className="border-b border-border/40 hover:bg-border/10 transition-colors">
                  <td className="p-4 font-semibold text-foreground">{row.feature}</td>
                  
                  {/* Starter Column */}
                  <td className="p-4 text-center text-muted-foreground">
                    {row.starter === "✓ (Manual)" ? (
                      <span className="flex justify-center text-primary font-bold">✓</span>
                    ) : row.starter === "✗" ? (
                      <span className="flex justify-center text-red-500 font-bold"><X className="h-3.5 w-3.5" /></span>
                    ) : (
                      row.starter
                    )}
                  </td>

                  {/* Professional Column */}
                  <td className="p-4 text-center text-muted-foreground bg-primary/5 font-semibold text-primary">
                    {row.professional === "✓ (Automatic)" || row.professional === "✓" || row.professional === "✓ (Pre-built)" ? (
                      <span className="flex justify-center text-primary font-bold">✓</span>
                    ) : row.professional === "✗" ? (
                      <span className="flex justify-center text-red-500 font-bold"><X className="h-3.5 w-3.5" /></span>
                    ) : (
                      row.professional
                    )}
                  </td>

                  {/* Enterprise Column */}
                  <td className="p-4 text-center text-muted-foreground">
                    {row.enterprise === "✓ (Automatic)" || row.enterprise === "✓" || row.enterprise === "✓ (Custom Webroles)" || row.enterprise === "✓ (Custom Webhooks)" ? (
                      <span className="flex justify-center text-primary font-bold">✓</span>
                    ) : (
                      row.enterprise
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing FAQs Accordion */}
      <div className="mt-24 max-w-4xl mx-auto border-t border-border/60 pt-16">
        <h2 className="text-xl font-bold text-center text-foreground uppercase mb-8">Pricing FAQ</h2>
        <Accordion items={pricingFaqs} />
      </div>
    </div>
  );
}
