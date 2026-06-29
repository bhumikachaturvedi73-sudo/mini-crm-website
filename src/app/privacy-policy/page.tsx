import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | WAV Digital Solutions",
  description: "WAV Digital Solutions privacy policy — how we collect, use, and protect your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <div style={{ backgroundColor: "#181b25", minHeight: "100vh" }}>
      <div style={{ borderBottom: "1px solid #2a2e3b", padding: "5rem 0 3rem" }}>
        <div className="container-wav">
          <div className="wav-eyebrow" style={{ marginBottom: "1rem" }}>Legal</div>
          <h1 className="wav-h1" style={{ color: "#f0f2f7" }}>Privacy Policy</h1>
          <p style={{ color: "#525866", fontSize: "0.875rem", fontFamily: '"JetBrains Mono", monospace', marginTop: "0.75rem" }}>
            Last updated: June 2026
          </p>
        </div>
      </div>
      <div className="container-wav section-padding">
        <div style={{ maxWidth: "720px", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {[
            {
              title: "1. Information We Collect",
              body: "We collect information you provide directly to us, such as your name, email address, phone number, and project details when you submit our contact form or book a consultation. We also collect usage data through analytics tools like Google Analytics (anonymized).",
            },
            {
              title: "2. How We Use Your Information",
              body: "We use your information to respond to your inquiries, provide our services, send project updates, and improve our website. We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website (Resend for email, Vercel for hosting).",
            },
            {
              title: "3. Contact Form Data",
              body: "When you submit our contact form, your data is transmitted via Resend (our email service provider) to our team email. We retain this data for as long as necessary to respond to your inquiry and fulfill any resulting engagement.",
            },
            {
              title: "4. Cookies",
              body: "Our website uses cookies for analytics (Google Analytics) and to improve site performance. You may disable cookies in your browser settings. Disabling cookies may affect certain website functionality.",
            },
            {
              title: "5. Data Security",
              body: "We implement appropriate technical measures to protect your information. Our website is served over HTTPS. Contact form data is transmitted via encrypted connections to our service providers.",
            },
            {
              title: "6. Your Rights",
              body: "You have the right to access, correct, or delete your personal information. To exercise these rights, contact us at ksujit536@gmail.com.",
            },
            {
              title: "7. Contact",
              body: "For privacy-related inquiries, contact us at ksujit536@gmail.com or via WhatsApp at +91 98333 78348.",
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 style={{ fontFamily: '"Inter", system-ui, sans-serif', fontWeight: 700, fontSize: "1rem", color: "#f0f2f7", marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>{section.title}</h2>
              <p style={{ color: "#8a93a8", fontSize: "0.9rem", lineHeight: 1.75, margin: 0 }}>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
