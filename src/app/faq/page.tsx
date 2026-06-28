import FAQClient from "./FAQClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | Frequently Asked Questions",
  description: "Find answers regarding WAV-CRM capabilities, database importing, WhatsApp template sync, billing tiers, and data security standards.",
  alternates: {
    canonical: "https://wav-crm.io/faq",
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is WAV-CRM and who is it designed for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WAV-CRM is a simplified yet powerful relationship management tool built specifically for growing startups, small-to-medium businesses, and sales teams who want to organize their pipelines without the heavy overhead and complexity of traditional enterprise software."
      }
    },
    {
      "@type": "Question",
      "name": "How long does onboarding take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can set up your workspace in under 2 minutes. Our automatic CSV importer mappings and step-by-step guides make transitioning your contacts and deals from Excel sheets instant."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use WAV-CRM on my phone?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! WAV-CRM is designed mobile-first, ensuring you can review client history, log task status, and update deal pipelines cleanly from your phone, tablet, or laptop browser without needing a separate app download."
      }
    },
    {
      "@type": "Question",
      "name": "Is my customer data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All data is encrypted in transit and at rest using AES-256 standard encryption. Our hosting infrastructure is ISO 27001 and SOC 2 Type II certified with 24/7 security monitoring."
      }
    }
  ]
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQClient />
    </>
  );
}
