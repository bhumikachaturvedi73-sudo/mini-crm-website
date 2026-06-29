"use client";

import { useActionState, useRef } from "react";
import { sendContactEmail, type ContactFormState } from "./actions";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const initialState: ContactFormState = { success: false, message: "" };

const services = [
  "Website Development",
  "Custom Software Development",
  "CRM Development",
  "AI Automation Solutions",
  "WAV CRM (SaaS)",
  "WAV Kirana ERP (SaaS)",
  "Other / Not sure",
];

const budgets = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet",
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "#1c202b",
  border: "1px solid #2a2e3b",
  color: "#f0f2f7",
  padding: "10px 14px",
  fontSize: "0.875rem",
  fontFamily: "inherit",
  outline: "none",
  borderRadius: 0,
  transition: "border-color 150ms ease",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.6875rem",
  fontWeight: 700,
  textTransform: "uppercase" as const,
  letterSpacing: "0.1em",
  color: "#8a93a8",
  marginBottom: "6px",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendContactEmail, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div style={{ border: "1px solid #2a2e3b", backgroundColor: "#1c202b" }}>
      {/* Form header */}
      <div style={{ padding: "1.25rem 2rem", borderBottom: "1px solid #2a2e3b", backgroundColor: "#151720" }}>
        <span className="wav-eyebrow" style={{ color: "#a6ff00" }}>Send a Message</span>
      </div>

      <form ref={formRef} action={formAction} style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {/* Name + Email */}
        <div style={{ gap: "1rem" }} className="grid grid-cols-1 sm:grid-cols-2">
          <div>
            <label htmlFor="name" style={labelStyle}>Full Name *</label>
            <input id="name" name="name" type="text" required placeholder="Your name" style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
            />
          </div>
          <div>
            <label htmlFor="email" style={labelStyle}>Email Address *</label>
            <input id="email" name="email" type="email" required placeholder="you@company.com" style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" style={labelStyle}>Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" placeholder="+91 9XXXXXXXXX" style={inputStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
          />
        </div>

        {/* Service + Budget */}
        <div style={{ gap: "1rem" }} className="grid grid-cols-1 sm:grid-cols-2">
          <div>
            <label htmlFor="service" style={labelStyle}>Service Needed</label>
            <select id="service" name="service" style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
            >
              <option value="">Select a service</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="budget" style={labelStyle}>Budget Range</label>
            <select id="budget" name="budget" style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
            >
              <option value="">Select budget</option>
              {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" style={labelStyle}>Tell us about your project *</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Describe what you're building, who it's for, and any specific requirements..."
            style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
            onFocus={(e) => { e.currentTarget.style.borderColor = "#a6ff00"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "#2a2e3b"; }}
          />
        </div>

        {/* Status message */}
        {state.message && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.625rem",
              padding: "0.875rem 1rem",
              border: `1px solid ${state.success ? "rgba(166,255,0,0.3)" : "rgba(251,55,72,0.3)"}`,
              backgroundColor: state.success ? "rgba(166,255,0,0.05)" : "rgba(251,55,72,0.05)",
            }}
          >
            {state.success ? (
              <CheckCircle2 size={16} color="#a6ff00" style={{ flexShrink: 0, marginTop: "1px" }} />
            ) : (
              <AlertCircle size={16} color="#fb3748" style={{ flexShrink: 0, marginTop: "1px" }} />
            )}
            <span style={{ color: state.success ? "#a6ff00" : "#fb3748", fontSize: "0.875rem" }}>
              {state.message}
            </span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isPending}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            backgroundColor: isPending ? "#8fd900" : "#a6ff00",
            color: "#000",
            border: "none",
            padding: "13px 24px",
            fontSize: "0.9375rem",
            fontWeight: 700,
            cursor: isPending ? "not-allowed" : "pointer",
            fontFamily: "inherit",
            transition: "background-color 150ms ease",
            borderRadius: 0,
            width: "100%",
          }}
        >
          {isPending ? (
            <>
              <span className="wav-spinner" style={{ width: "16px", height: "16px", borderWidth: "2px" }} />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>

        <p style={{ color: "#525866", fontSize: "0.75rem", textAlign: "center", margin: 0 }}>
          We respond within 24 hours. No spam, ever.
        </p>
      </form>
    </div>
  );
}
