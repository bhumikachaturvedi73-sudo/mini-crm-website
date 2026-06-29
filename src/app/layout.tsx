import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAV-CRM | B2B Pipeline Command Center & Lead Processing",
  description: "Optimize your B2B sales funnel with WAV-CRM. Ingest leads, automate templates, and track conversions in a zero-radius, high-density dashboard.",
  keywords: ["WAV-CRM", "B2B CRM", "Sales Pipeline Command Center", "Lead Tracking Software", "Outreach Automation", "Sales Kanban", "Operator Workspace"],
  alternates: {
    canonical: "https://wav-crm.io",
  },
  openGraph: {
    title: "WAV-CRM | B2B Pipeline Command Center & Lead Processing",
    description: "Optimize your B2B sales funnel with WAV-CRM. Ingest leads, automate templates, and track conversions in a zero-radius, high-density dashboard.",
    type: "website",
    url: "https://wav-crm.io",
  },
  twitter: {
    card: "summary_large_image",
    title: "WAV-CRM",
    description: "The B2B pipeline command center for high-performance operators.",
  }
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "WAV-CRM",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "19.00",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "840"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/20 transition-colors duration-300">
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <WhatsAppButton />
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
