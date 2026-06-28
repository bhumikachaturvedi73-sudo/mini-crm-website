import ContactClient from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAV-CRM | Contact Customer Support & Sales",
  description: "Reach out to the WAV-CRM sales and support team. Inquire about custom databases, Enterprise agreements, and pricing evaluations.",
  keywords: ["Contact WAV-CRM", "WAV-CRM Support", "CRM Help Desk", "Customer Success"],
  alternates: {
    canonical: "https://wav-crm.io/contact",
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
