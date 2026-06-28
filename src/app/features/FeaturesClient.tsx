"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Users, TrendingUp, CheckSquare, Calendar, ShieldAlert, 
  Bell, FileText, Share2, ClipboardList, ShieldCheck,
  Search, Check, Sparkles, Database, MailOpen
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CRMFeature {
  id: string;
  name: string;
  category: "sales" | "collaboration" | "operations";
  icon: React.ComponentType<any>;
  description: string;
  benefits: string[];
  mockVisual: () => React.ReactNode;
}

const featuresList: CRMFeature[] = [
  {
    id: "lead-management",
    name: "Lead Management",
    category: "sales",
    icon: Database,
    description: "Capture leads automatically from social channels, email forms, and API integrations. Qualify and score them based on activity patterns.",
    benefits: [
      "Auto-capture from custom website forms",
      "Lead engagement scoring metrics",
      "Dynamic agent allocation rules",
      "Pipeline entry triggers"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-4 bg-background/50 border border-border rounded-none">
        <div className="flex items-center justify-between border-b border-border/60 pb-2">
          <span className="font-bold text-xs">New Lead Capture</span>
          <span className="text-[10px] text-accent font-semibold bg-accent/10 px-2 py-0.5 rounded-none">High Score</span>
        </div>
        <div className="text-xs space-y-1">
          <div className="flex justify-between"><span className="text-muted">Name:</span> <span className="font-medium text-foreground">Arthur Pendragon</span></div>
          <div className="flex justify-between"><span className="text-muted">Source:</span> <span className="font-medium text-foreground font-mono text-[10px]">Web Contact Form</span></div>
          <div className="flex justify-between"><span className="text-muted">Budget:</span> <span className="font-medium text-foreground">$15,000</span></div>
          <div className="flex justify-between"><span className="text-muted">Score:</span> <span className="font-bold text-primary">92/100</span></div>
        </div>
      </div>
    )
  },
  {
    id: "customer-management",
    name: "Customer Management",
    category: "operations",
    icon: Users,
    description: "Maintain a 360-degree view of your customer relations. Track purchase history, logs, tickets, and communications in a unified database.",
    benefits: [
      "Unified purchase & transaction logs",
      "Customer lifetime value tracker",
      "Support ticket link associations",
      "Segment custom filtering queries"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-4 bg-background/50 border border-border rounded-none">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">GW</div>
          <div>
            <h4 className="font-bold text-xs">Ginevra Weasley</h4>
            <p className="text-[9px] text-muted">Customer since 2024</p>
          </div>
        </div>
        <div className="mt-2 text-[10px] flex items-center justify-between p-2 rounded-none bg-border/20 border border-border">
          <span className="text-muted">Total Sales Value</span>
          <span className="font-extrabold text-foreground">$4,850.00</span>
        </div>
      </div>
    )
  },
  {
    id: "contact-management",
    name: "Contact Management",
    category: "operations",
    icon: ClipboardList,
    description: "Keep individual profiles organized with their associated companies, roles, active phone numbers, social handles, and notes.",
    benefits: [
      "One-click spreadsheet migrations",
      "Automatic duplicates merge check",
      "Intertwined organizational mapping",
      "Social media accounts auto-fetch"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-4 bg-background/50 border border-border rounded-none">
        <div className="border border-border/80 rounded-none p-2.5 bg-card/60 flex flex-col gap-1">
          <div className="font-semibold text-[11px] text-foreground">John Doe</div>
          <div className="text-[9px] text-muted">Engineering Lead at Stark Industries</div>
          <div className="text-[9px] text-primary hover:underline mt-1 font-mono">john.doe@stark.com</div>
        </div>
      </div>
    )
  },
  {
    id: "task-management",
    name: "Task Management",
    category: "collaboration",
    icon: CheckSquare,
    description: "Create, prioritize, and assign sales tasks. Receive push alerts for meetings, follow-ups, and invoice reviews.",
    benefits: [
      "Task dependencies & priorities setup",
      "Recurring task schedules",
      "Agent delegation triggers",
      "Calendar sync alerts"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-4 bg-background/50 border border-border rounded-none">
        <div className="flex items-center gap-2 p-2 rounded-none bg-card/80 border border-border/50">
          <input type="checkbox" readOnly checked className="accent-primary" />
          <div className="text-left">
            <p className="text-[10px] font-semibold line-through text-muted-foreground">Follow-up with Stark Inc.</p>
            <p className="text-[8px] text-muted">Completed today at 11:30 AM</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-none bg-card/80 border border-border/50">
          <input type="checkbox" readOnly className="accent-primary" />
          <div className="text-left">
            <p className="text-[10px] font-semibold text-foreground">Review reconciliation sheets</p>
            <p className="text-[8px] text-red-500 font-bold">Due in 2 hours</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "sales-pipeline",
    name: "Sales Pipeline",
    category: "sales",
    icon: TrendingUp,
    description: "Build custom deal pipelines matching your sales cycle. Drag deals across columns and track weighted pipeline values.",
    benefits: [
      "Drag-and-drop Kanban columns",
      "Multiple pipeline channels setup",
      "Automatic value calculation weights",
      "Pipeline stagnation alerts"
    ],
    mockVisual: () => (
      <div className="flex gap-2 p-2 bg-background/50 border border-border rounded-none">
        <div className="flex-1 rounded-none p-1.5 bg-card border border-border text-center">
          <div className="text-[8px] font-bold text-muted uppercase">Proposal</div>
          <div className="text-[9px] font-bold mt-1 text-foreground">$12.5k</div>
        </div>
        <div className="flex-1 rounded-none p-1.5 bg-primary/10 border border-primary/20 text-center">
          <div className="text-[8px] font-bold text-primary uppercase">Negot.</div>
          <div className="text-[9px] font-bold mt-1 text-primary">$45k</div>
        </div>
      </div>
    )
  },
  {
    id: "reports-analytics",
    name: "Reports & Analytics",
    category: "sales",
    icon: FileText,
    description: "Analyze monthly team activity, lead velocity, win rates, and pipeline values. Export customized CSV reports in seconds.",
    benefits: [
      "Real-time pipeline value dashboards",
      "Custom date range filters",
      "Conversion tracking trends",
      "Automatic scheduled report emails"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-1.5 p-4 bg-background/50 border border-border rounded-none text-xs">
        <div className="flex justify-between font-bold border-b border-border/60 pb-1">
          <span>Q2 Win Rate</span>
          <span className="text-accent">+14.2%</span>
        </div>
        <div className="w-full bg-border rounded-full h-2 mt-1">
          <div className="bg-primary h-2 rounded-full" style={{ width: '68%' }} />
        </div>
        <span className="text-[8px] text-muted text-right block">68% Deals Won (Overall)</span>
      </div>
    )
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    category: "collaboration",
    icon: Share2,
    description: "Coordinate actions internally. Tag members in lead files, write joint log entries, and delegate tasks smoothly.",
    benefits: [
      "Internal lead comments & @tags",
      "Shared timeline view events",
      "Activity logs timeline record",
      "Team notifications triggers"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-3 bg-background/50 border border-border rounded-none">
        <div className="text-[10px] p-2 bg-card rounded-none border border-border">
          <span className="font-bold text-primary">@JaneDoe</span>
          <span className="text-muted-foreground ml-1">Assigned this lead to you. Needs call today.</span>
        </div>
      </div>
    )
  },
  {
    id: "notifications",
    name: "Notifications",
    category: "collaboration",
    icon: Bell,
    description: "Get real-time push alerts on web and email for incoming leads, client replies, and task reminders.",
    benefits: [
      "Instant desktop web push alerts",
      "Customizable daily brief emails",
      "SMS warnings for hot pipelines",
      "Activity trigger filters settings"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-3 bg-background/50 border border-border rounded-none">
        <div className="flex items-start gap-2 text-[10px] p-2 rounded-none bg-blue-500/10 text-primary border border-blue-500/20">
          <Bell className="h-3 w-3 mt-0.5" />
          <div>
            <p className="font-bold">Deal Closed!</p>
            <p className="text-[8px] text-muted-foreground">Wayne Enterprises deal won ($45k)</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "calendar",
    name: "Calendar",
    category: "collaboration",
    icon: Calendar,
    description: "Sync your CRM with Google Calendar or Outlook. Book demo links and record outcomes straight inside contacts.",
    benefits: [
      "Two-way Google & Outlook sync",
      "Automated booking link creation",
      "Meeting room coordinates tracking",
      "Post-meeting log worksheets"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-3 bg-background/50 border border-border rounded-none">
        <div className="grid grid-cols-7 gap-1 text-[8px] text-center text-muted font-bold">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div className="grid grid-cols-7 gap-1 text-[9px] text-center text-foreground font-semibold">
          <span>12</span><span>13</span><span className="bg-primary text-black rounded-full h-4 w-4 flex items-center justify-center m-auto font-bold">14</span><span>15</span><span>16</span><span>17</span><span>18</span>
        </div>
      </div>
    )
  },
  {
    id: "role-based-access",
    name: "Role-Based Access",
    category: "operations",
    icon: ShieldCheck,
    description: "Establish access parameters. Define admin, manager, and agent levels to secure customer registers and financial columns.",
    benefits: [
      "Custom role permissions setups",
      "Read/Write/Delete column filters",
      "Financial charts lock toggles",
      "Security access history reports"
    ],
    mockVisual: () => (
      <div className="flex flex-col gap-2 p-3 bg-background/50 border border-border rounded-none">
        <div className="flex justify-between items-center text-[10px] p-1.5 bg-card rounded-none border border-border">
          <span className="font-semibold">Financial Data</span>
          <span className="text-[9px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-none">Admin Only</span>
        </div>
      </div>
    )
  }
];

export default function FeaturesClient() {
  const [filter, setFilter] = useState<"all" | "sales" | "collaboration" | "operations">("all");

  const filteredFeatures = featuresList.filter(
    (f) => filter === "all" || f.category === filter
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="tech-badge mb-4"
        >
          <Sparkles className="h-3 w-3" /> Core Capabilities
        </motion.div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl uppercase">
          Everything You Need to Scale Sales
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          WAV-CRM provides streamlined dashboards and automated integrations. Select a module category to see its core functionalities.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-10 flex justify-center border-b border-border/80 pb-1">
        <div className="flex gap-2">
          {(["all", "sales", "collaboration", "operations"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 capitalize transition-all cursor-pointer rounded-none ${
                filter === cat
                  ? "border-primary text-primary"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {cat === "all" ? "All Features" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredFeatures.map((feat) => (
            <motion.div
              layout
              key={feat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col md:flex-row gap-6 p-6 rounded-none border border-border bg-card shadow-none hover:border-primary/30 transition-all duration-150 group"
            >
              {/* Feature Text Info */}
              <div className="flex-grow space-y-4 md:w-3/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-none bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-150">
                    <feat.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground uppercase">{feat.name}</h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>

                {/* Benefits checklist */}
                <ul className="space-y-2">
                  {feat.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Graphic Mockup Panel */}
              <div className="md:w-2/5 flex items-center justify-center p-4 bg-border/20 rounded-none border border-border/60 self-start md:self-center h-full min-h-[140px]">
                {feat.mockVisual()}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* CTA Bottom Banner */}
      <div className="mt-20 text-center rounded-none bg-primary/5 border border-primary/20 p-8 md:p-12 max-w-4xl mx-auto shadow-none">
        <h2 className="text-2xl font-bold text-foreground uppercase">Want to see all these features live?</h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
          Start your 14-day free trial right now and test our automation workflows in real-time. Setup takes less than 2 minutes.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/signup" className="px-5 py-2.5 rounded-none bg-primary hover:bg-primary-hover text-black text-sm font-bold uppercase tracking-wider transition-colors duration-150">
            Start Free Trial
          </Link>
          <Link href="/contact" className="px-5 py-2.5 rounded-none border border-border bg-card hover:bg-border/20 text-foreground text-sm font-semibold uppercase tracking-wider transition-colors duration-150">
            Book Live Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
