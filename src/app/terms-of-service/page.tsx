import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | WAV Digital Solutions",
  description: "WAV Digital Solutions terms of service — governing use of our website and services.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfService() {
  return (
    <div style={{ backgroundColor: "#181b25", minHeight: "100vh" }}>
      <div style={{ borderBottom: "1px solid #2a2e3b", padding: "5rem 0 3rem" }}>
        <div className="container-wav">
          <div className="wav-eyebrow" style={{ marginBottom: "1rem" }}>Legal</div>
          <h1 className="wav-h1" style={{ color: "#f0f2f7" }}>Terms of Service</h1>
          <p style={{ color: "#525866", fontSize: "0.875rem", fontFamily: '"JetBrains Mono", monospace', marginTop: "0.75rem" }}>
            Last updated: June 2026
          </p>
        </div>
      </div>
      <div className="container-wav section-padding">
        <div style={{ maxWidth: "720px", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {[
            {
              title: "1. Acceptance of Terms",
              body: "By accessing or using the wavdigitalsolutions.com website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website.",
            },
            {
              title: "2. Services",
              body: "WAV Digital Solutions provides website development, custom software development, ERP development, CRM development, and AI automation services. Specific terms for each engagement are governed by the project agreement signed between WAV Digital Solutions and the client.",
            },
            {
              title: "3. Intellectual Property",
              body: "All content on this website including text, graphics, code, and design is owned by WAV Digital Solutions. Custom software, websites, and other deliverables built for clients are transferred to the client upon final payment, as specified in the project agreement.",
            },
            {
              title: "4. Limitation of Liability",
              body: "WAV Digital Solutions shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or website. Our total liability for any claim is limited to the amount paid by the client for the specific service giving rise to the claim.",
            },
            {
              title: "5. SaaS Products",
              body: "Use of WAV CRM, WAV Kirana ERP, and other SaaS products is governed by separate subscription agreements. These products are provided 'as is' with the features and uptime commitments specified in the subscription plan.",
            },
            {
              title: "6. Privacy",
              body: "Your use of our website is also governed by our Privacy Policy, which is incorporated by reference into these Terms.",
            },
            {
              title: "7. Governing Law",
              body: "These Terms are governed by the laws of India. Any disputes shall be resolved in the courts of Maharashtra, India.",
            },
            {
              title: "8. Contact",
              body: "For questions about these Terms, contact us at ksujit536@gmail.com or +91 98333 78348.",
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
