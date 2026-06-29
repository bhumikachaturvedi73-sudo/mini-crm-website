import FAQAccordion from "@/components/ui/FAQAccordion";
import FadeIn from "@/components/animation/FadeIn";
import { TextReveal } from "@/components/animation/AwwwardsAnim";

const faqs = [
  {
    question: "What types of businesses do you build software for?",
    answer:
      "We build for small and medium businesses across healthcare, retail, education, professional services, and manufacturing. If your business has operational processes that could be digitized or automated, we can build the software to do it. We've delivered projects for physiotherapy clinics, retail kirana stores, sales teams, and startups.",
  },
  {
    question: "How long does it take to build a website or custom software?",
    answer:
      "A professional marketing website typically takes 3–6 weeks. A custom software MVP (minimum viable product) takes 6–12 weeks depending on complexity. ERP or CRM platforms with multiple modules take 3–5 months. We always agree on a detailed timeline before starting, and we deliver on it.",
  },
  {
    question: "What is the difference between WAV CRM and a custom CRM?",
    answer:
      "WAV CRM is our ready-to-deploy SaaS product — you can start using it immediately with your team. A custom CRM is built from scratch to match your exact sales process, industry terminology, and reporting needs. If WAV CRM covers your needs, it's faster and more cost-effective. If you have unique requirements, we build custom.",
  },
  {
    question: "Do you provide ongoing support after the project is launched?",
    answer:
      "Yes. Every project includes a post-launch support period. We offer monthly maintenance packages for bug fixes, security updates, and minor feature additions. For SaaS products like WAV CRM and WAV Kirana ERP, support is included in the subscription.",
  },
  {
    question: "Can you migrate our existing system to a new platform?",
    answer:
      "Yes. We regularly handle data migrations — from Excel spreadsheets, legacy software, or older websites to modern platforms. We assess your existing data, build the migration pipeline, validate data integrity, and ensure zero data loss before switching over.",
  },
  {
    question: "How do you handle project communication and updates?",
    answer:
      "You get a dedicated project manager and weekly status updates via WhatsApp or email. We use a project board you can view anytime. For larger projects, we schedule bi-weekly video calls. You always know exactly where your project stands.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "We price per project based on scope, timeline, and complexity — not by the hour. After an initial free consultation, we provide a detailed proposal with a fixed price and milestone-based payment schedule. No surprise charges.",
  },
];

export default function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      style={{ backgroundColor: "#181b25", borderTop: "1px solid #2a2e3b" }}
      className="section-padding"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-wav">
        <div
          style={{
            gap: "4rem",
            alignItems: "start",
          }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16"
        >
          {/* Left: header */}
          <FadeIn className="relative lg:sticky lg:top-[100px]" style={{ height: "fit-content" }}>
            <div>
              <div className="wav-eyebrow" style={{ marginBottom: "1rem", color: "#a6ff00" }}>
                FAQ
              </div>
              <h2 className="wav-h2" style={{ color: "#f0f2f7", marginBottom: "1.25rem", display: "block" }}>
                <TextReveal text="Common" delay={0.1} />
                <br />
                <TextReveal text="questions." delay={0.2} />
              </h2>
              <p style={{ color: "#8a93a8", fontSize: "0.9rem", lineHeight: 1.7 }}>
                Can't find your answer? We're happy to talk.
              </p>
              <a
                href="https://wa.me/919833378348?text=Hi+WAV!+I+have+a+question."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wav-secondary"
                style={{ marginTop: "1.5rem", display: "inline-flex", fontSize: "0.8125rem" }}
              >
                Ask on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* Right: accordion */}
          <FadeIn className="lg:col-span-2" delay={0.15}>
            <div>
              <FAQAccordion items={faqs} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
