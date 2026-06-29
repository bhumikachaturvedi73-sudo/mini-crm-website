"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/animation/FadeIn";
import { SpotlightCard } from "@/components/animation/AwwwardsAnim";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    plan: "starter",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Mock API call timer
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: "", email: "", company: "", plan: "starter", message: "" });
    }, 1500);
  };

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
        
        {/* Page header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn direction="up" delay={0.1}>
            <div className="tech-badge mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Support channels
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
              Get in Touch with Our Team
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-4 text-sm text-muted-foreground">
              Have questions about the setup process, integration layers, or Enterprise custom agreements? We are here to assist.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
          
          {/* Left Side: Contact Information & Mock Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card Info */}
            <FadeIn direction="left" delay={0.2}>
              <SpotlightCard className="rounded-none border border-border bg-card p-6 shadow-none space-y-5">
                <h3 className="font-bold text-lg text-foreground border-b border-border/60 pb-3 uppercase text-left">Contact Channels</h3>
                
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-none bg-primary/5 text-primary border border-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="text-left text-sm">
                    <p className="font-bold text-foreground uppercase">Email Customer Success</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Replies in under 2 hours.</p>
                    <a href="mailto:support@wav-crm.io" className="text-xs text-primary font-semibold hover:underline block mt-1 font-mono">
                      support@wav-crm.io
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-none bg-primary/5 text-primary border border-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="text-left text-sm">
                    <p className="font-bold text-foreground uppercase">Support Hotline</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Mon–Fri from 9 AM to 6 PM EST.</p>
                    <a href="tel:+15551234567" className="text-xs text-primary font-semibold hover:underline block mt-1 font-mono">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-none bg-primary/5 text-primary border border-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="text-left text-sm">
                    <p className="font-bold text-foreground uppercase">Corporate Headquarters</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      100 Pine Street, Suite 1500,<br /> San Francisco, CA 94111
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>

            {/* Location Mockup Map */}
            <FadeIn direction="left" delay={0.3}>
              <SpotlightCard className="rounded-none border border-border bg-card p-6 shadow-none overflow-hidden text-center relative group">
                <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest text-left mb-3">Office Location</h4>
                
                {/* SVG Visual map */}
                <div className="relative aspect-video rounded-none bg-slate-950 border border-border/80 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 200 100" className="w-full h-full stroke-slate-800 fill-none opacity-20">
                    <path d="M 0,20 Q 50,40 100,20 T 200,30" strokeWidth="2" />
                    <path d="M 0,60 Q 60,80 120,50 T 200,80" strokeWidth="2" />
                    <path d="M 40,0 L 40,100" strokeWidth="1" />
                    <path d="M 120,0 L 120,100" strokeWidth="1" />
                    <path d="M 160,0 L 160,100" strokeWidth="1.5" />
                  </svg>

                  {/* Marker pin */}
                  <div className="absolute inset-0 m-auto h-12 w-12 flex items-center justify-center">
                    <span className="absolute h-8 w-8 rounded-full bg-primary/20 animate-ping border border-primary/40" />
                    <div className="relative h-6 w-6 rounded-none bg-primary flex items-center justify-center text-black border-2 border-primary shadow-none">
                      <MapPin className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-2.5 left-2.5 bg-card border border-border rounded-none px-2 py-1 text-[8px] font-semibold text-foreground text-left shadow-none">
                    Pine St & Front St, SF
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <FadeIn direction="right" delay={0.2}>
              <SpotlightCard className="rounded-none border border-border bg-card p-6 shadow-none">
                <AnimatePresence mode="wait">
                  {!success ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 text-left"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="name" className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Full Name</label>
                          <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="email" className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Work Email</label>
                          <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="company" className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Company Name</label>
                          <input
                            type="text"
                            id="company"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="plan" className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Plan Interest</label>
                          <select
                            id="plan"
                            value={formData.plan}
                            onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                            className="rounded-none border border-border bg-[#181b25] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground font-semibold"
                          >
                            <option value="starter">Starter Plan ($19/mo)</option>
                            <option value="professional">Professional Plan ($49/mo)</option>
                            <option value="enterprise">Enterprise Plan ($99/mo)</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="message" className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Message</label>
                        <textarea
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
                          placeholder="Describe your sales goals..."
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-wav-primary w-full justify-center"
                        style={{ height: "44px" }}
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" /> Send Message
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center text-center p-8 space-y-4"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-none bg-primary/10 text-primary border border-primary/20">
                        <MessageSquare className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground uppercase">Message Received!</h3>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        Thank you for contacting us. A Customer Success coordinator has been notified and will reach out to you via your email shortly.
                      </p>
                      <button
                        onClick={() => setSuccess(false)}
                        className="btn-wav-secondary"
                        style={{ padding: "8px 16px" }}
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
