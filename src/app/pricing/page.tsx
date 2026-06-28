import PricingClient from "./PricingClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | Flexible Pricing Plans for Teams",
  description: "View pricing details for WAV-CRM, including Starter, Professional, and Enterprise plans. Start your 14-day free trial on any resource tier.",
  keywords: ["WAV-CRM Pricing", "B2B CRM Cost", "CRM Subscription Tiers", "Sales Software pricing"],
  alternates: {
    canonical: "https://wav-crm.io/pricing",
  }
};

export default function PricingPage() {
  return <PricingClient />;
}
