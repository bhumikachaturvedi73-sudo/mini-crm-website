"use client";

import { MessageSquare, Mail, CreditCard, Play, Layers, Calendar, BarChart2 } from "lucide-react";
import { SlackIcon } from "@/components/ui/BrandIcons";

const integrationsList = [
  { name: "Slack", icon: SlackIcon, color: "text-[#4A154B] bg-[#4A154B]/10", desc: "Sync updates and alert channels" },
  { name: "WhatsApp", icon: MessageSquare, color: "text-[#25D366] bg-[#25D366]/10", desc: "Automate message campaigns" },
  { name: "Gmail", icon: Mail, color: "text-[#EA4335] bg-[#EA4335]/10", desc: "Log emails to contact timelines" },
  { name: "Stripe", icon: CreditCard, color: "text-[#635BFF] bg-[#635BFF]/10", desc: "Track invoice payment statuses" },
  { name: "Zoom", icon: Play, color: "text-[#2D8CFF] bg-[#2D8CFF]/10", desc: "Schedule and record sales calls" },
  { name: "Zapier", icon: Layers, color: "text-[#FF4F00] bg-[#FF4F00]/10", desc: "Connect with 5000+ other apps" },
  { name: "Google Calendar", icon: Calendar, color: "text-[#4285F4] bg-[#4285F4]/10", desc: "Sync events and booking links" },
  { name: "Analytics", icon: BarChart2, color: "text-[#F4B400] bg-[#F4B400]/10", desc: "Export pipelines for reports" },
];

export default function Integrations() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Connect Your Existing Tools
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
          Mini CRM integrates with all the tools you already use, making onboarding instant.
        </p>

        {/* Infinite scrolling row */}
        <div className="relative mt-12 flex items-center overflow-hidden w-full py-4 border-y border-border/50">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee flex gap-8">
            {/* First sequence */}
            {integrationsList.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-6 py-4 rounded-none bg-card border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-none cursor-default group"
              >
                <div className={`p-2.5 rounded-none ${item.color} group-hover:scale-110 transition-transform duration-200`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-sm text-foreground">{item.name}</h3>
                  <p className="text-xs text-muted w-40 truncate">{item.desc}</p>
                </div>
              </div>
            ))}
            {/* Second duplicate sequence for infinite feel */}
            {integrationsList.map((item, idx) => (
              <div
                key={`dup-${idx}`}
                className="flex items-center gap-3 px-6 py-4 rounded-none bg-card border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-none cursor-default group"
              >
                <div className={`p-2.5 rounded-none ${item.color} group-hover:scale-110 transition-transform duration-200`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-sm text-foreground">{item.name}</h3>
                  <p className="text-xs text-muted w-40 truncate">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
