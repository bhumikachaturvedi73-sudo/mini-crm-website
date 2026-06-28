"use client";

import Link from "next/link";
import { 
  Check, Play, ArrowRight, Star, Shield, Zap, Sparkles, 
  TrendingUp, Users2, Database, ShieldCheck, MailPlus, Terminal, Code2, Cpu
} from "lucide-react";
import DashboardMockup from "@/components/ui/DashboardMockup";
import Accordion from "@/components/ui/Accordion";
import Integrations from "@/components/Integrations";

const stats = [
  { label: "High Priority Rank", value: "90+ Score", icon: Zap },
  { label: "Leads Processed", value: "2.4M+", icon: Database },
  { label: "SLA Uptime", value: "99.99%", icon: ShieldCheck },
  { label: "Accuracy Target", value: "98% Inbound", icon: TrendingUp },
];

const scoringRules = [
  { status: "Website Not Working", score: "98", desc: "Urgent redesign priority" },
  { status: "No Website Found", score: "95", desc: "Greenfield local prospect" },
  { status: "Directory Listing Only", score: "88", desc: "Relies on yellow pages" },
  { status: "Social Media Only", score: "85", desc: "Lacks professional site" },
  { status: "Suspicious Domain", score: "82", desc: "Uses free host mappings" },
  { status: "Outdated Website", score: "78", desc: "Legacy structure review" },
];

const apiEndpoints = [
  { method: "POST", path: "/api/auth/login", desc: "Authenticate active user profile nodes" },
  { method: "GET", path: "/api/dashboard/stats", desc: "Fetch real-time analytical metrics dashboard" },
  { method: "POST", path: "/api/upload/parse-headers", desc: "Parse CSV first-row column titles mapping UI" },
  { method: "POST", path: "/api/upload/process", desc: "Ingest CSV rows, validate address arrays & priority score" },
  { method: "POST", path: "/api/queue/bulk", desc: "Bulk queue leads for SMTP email template runs" },
];

const homeFaqs = [
  {
    question: "What is WAV: Lead Pipeline and who is it designed for?",
    answer: "WAV: Lead Pipeline (WAV: Outreach) is an operator-first cold email prospecting workspace. It processes raw maps data to score, clean, and queue campaigns for Indian B2B local markets without SaaS bloat."
  },
  {
    question: "How does the Dynamic Header Mapper work?",
    answer: "WAV reads any uploaded CSV headers and presents a mapping UI. You can map custom scraper columns directly to clean database fields (Emails, Website, Rating, Category) instantly."
  },
  {
    question: "What scoring parameters prioritize inbound prospects?",
    answer: "WAV weights leads from 0 to 100. Greenfield nodes (no website) get a 95 base score, ratings >= 4.0 get +3 bonuses, and missing email lists receive a -10 penalty to prioritize high-viability targets."
  },
  {
    question: "How does the system ensure SMTP outbox safety?",
    answer: "You can setup multiple SMTP profiles with daily limits. Outbox queue engines distribute campaigns automatically to prevent domain blacklisting."
  }
];

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen text-foreground">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 border-b border-border bg-sidebar/50">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none select-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column — Brand Thesis */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="tech-badge mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                <span>WAV: Outreach — Lead Pipeline System</span>
              </div>

              <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl md:text-6xl leading-none uppercase">
                Prospecting Control <br />
                <span className="text-primary">With Absolute Speed</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
                A high-density cold email pipeline command center. Ingest scraped map leads, map custom headers dynamically, and run intelligent queue outreach.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center rounded-none bg-primary hover:bg-primary-hover px-6 text-xs font-bold text-black uppercase tracking-wider transition-all duration-150 cursor-pointer"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-none border border-border bg-card hover:bg-border/20 px-6 text-xs font-bold text-foreground uppercase tracking-wider transition-all duration-150 cursor-pointer"
                >
                  Book Product Demo
                </Link>
              </div>

              <div className="mt-10 flex flex-col gap-2">
                <span className="wav-eyebrow">VERIFIED OPERATOR NODES</span>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 opacity-50 font-mono text-xs font-bold tracking-widest text-muted-foreground">
                  <span>MUMBAI.SYS</span>
                  <span>DELHI.PROSPECT</span>
                  <span>BLR.OUTPOST</span>
                  <span>HYD.NODE</span>
                </div>
              </div>
            </div>

            {/* Right Column — Command Terminal */}
            <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-none bg-[#111111] border border-border overflow-hidden shadow-none">
                <div className="flex items-center justify-between px-4 py-2.5 bg-sidebar border-b border-border">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500/80"></span>
                    <span className="h-2 w-2 rounded-full bg-amber-500/80"></span>
                    <span className="h-2 w-2 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="text-[9px] text-muted-foreground font-mono font-bold tracking-widest uppercase">OUTREACH_ENGINE</span>
                  <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
                </div>

                <div className="p-4 h-[260px] overflow-y-auto flex flex-col gap-2 font-mono text-[11px] text-muted-foreground text-left">
                  <div className="flex gap-1 text-primary">
                    <span>$</span>
                    <span>wav-outreach import --csv scraper_export.csv</span>
                  </div>
                  <div className="text-[10px] opacity-75">✓ columns detected: 14 raw headers</div>
                  <div className="text-[10px] opacity-75">✓ dynamic mapper initialized [Success]</div>
                  
                  <div className="flex gap-1 text-primary mt-1">
                    <span>$</span>
                    <span>wav-outreach score-leads --all</span>
                  </div>
                  <div className="text-[10px] opacity-75">→ running multi-factor viability heuristics...</div>
                  <div className="text-[10px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 self-start rounded-none font-bold uppercase tracking-wider">
                    SUCCESS — Ranked 34 High Priority Targets (Score &gt;= 90)
                  </div>
                  
                  <div className="text-[10px] opacity-75">✓ address_parser: normalized MH state listings</div>
                  <div className="text-[10px] text-info">→ smtp_queue: loaded email template (Outreach v1)</div>
                  
                  <div className="flex gap-1 items-center mt-1">
                    <span className="text-primary">$</span>
                    <span className="h-3 w-1.5 bg-primary animate-pulse"></span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. LIVE INTERACTION FUNNEL SECTION */}
      <section className="py-8 bg-background relative -mt-6 px-4">
        <div className="mx-auto max-w-7xl">
          <DashboardMockup />
        </div>
      </section>

      {/* 3. PERFORMANCE STATS SECTION */}
      <section className="py-16 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 border border-transparent hover:border-border transition-colors duration-150">
                <div className="flex h-12 w-12 items-center justify-center rounded-none bg-primary/5 text-primary border border-primary/10 mb-4">
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="wav-stat-display">{stat.value}</span>
                <span className="wav-eyebrow mt-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SCORING MATRIX EXPLAINER */}
      <section className="py-20 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="wav-eyebrow">VIABILITY RANKING ENGINE</span>
              <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase mt-3">
                Intelligent Lead Scoring Model
              </h2>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Prioritize prospects automatically based on their website viability. WAV weights base metrics, then applies adjustments based on ratings and direct email presence.
              </p>
              
              <div className="mt-8 space-y-4 text-left">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 h-6 w-6 rounded-none bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">+3</div>
                  <p className="text-xs text-muted-foreground"><strong className="text-foreground">Establishment Bonus</strong>: High ratings indicate high-value clients.</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 h-6 w-6 rounded-none bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">+2</div>
                  <p className="text-xs text-muted-foreground"><strong className="text-foreground">Social Presence Bonus</strong>: Valid Instagram/Facebook handles.</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 h-6 w-6 rounded-none bg-destructive/10 border border-destructive/20 text-destructive flex items-center justify-center text-[10px] font-bold">-10</div>
                  <p className="text-xs text-muted-foreground"><strong className="text-foreground">No Email Penalty</strong>: High friction outreach adjustment.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 w-full overflow-x-auto rounded-none border border-border bg-card">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-sidebar border-b border-border/80 font-bold">
                    <th className="p-4">Classification</th>
                    <th className="p-4">Base Score</th>
                    <th className="p-4">Target Indication</th>
                  </tr>
                </thead>
                <tbody>
                  {scoringRules.map((rule, idx) => (
                    <tr key={idx} className="border-b border-border/40 hover:bg-border/10 transition-colors">
                      <td className="p-4 font-semibold text-foreground">{rule.status}</td>
                      <td className="p-4 text-primary font-bold font-mono">{rule.score}</td>
                      <td className="p-4 text-muted-foreground">{rule.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* 5. API PORTAL OVERVIEW */}
      <section className="py-20 bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="wav-eyebrow">DEVELOPER REFERENCE</span>
            <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase mt-3">
              REST API Specifications
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Integrate WAV with external webhooks and scrapers. Secure JWT token authentication required on all endpoints.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {apiEndpoints.map((endpoint, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:items-center gap-4 p-4 border border-border bg-background/50 hover:border-primary/20 transition-colors">
                <span className={`inline-flex px-3 py-1 text-[10px] font-black font-mono uppercase rounded-none border self-start md:self-auto ${
                  endpoint.method === "POST" 
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                    : "bg-emerald-500/10 text-primary border-primary/20"
                }`}>
                  {endpoint.method}
                </span>
                <span className="font-mono text-xs text-foreground font-bold">{endpoint.path}</span>
                <span className="text-xs text-muted-foreground md:ml-auto">{endpoint.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SYSTEM INTEGRATIONS */}
      <Integrations />

      {/* 7. FAQS ACCORDION */}
      <section className="py-20 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="wav-eyebrow">SUPPORT DIRECTORY</span>
            <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase mt-3">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
              Review basic specs, database imports, and system support terms.
            </p>
          </div>
          <Accordion items={homeFaqs} />
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-hover transition-colors"
            >
              Browse complete FAQ directory <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. ACTION TRIGGER BANNER */}
      <section className="relative py-20 bg-background overflow-hidden px-4">
        <div className="mx-auto max-w-5xl rounded-none bg-card border border-border p-8 md:p-12 text-center text-foreground relative shadow-none">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="wav-eyebrow">GET STARTED</span>
            <h2 className="text-3xl font-black tracking-tighter uppercase text-foreground mt-3">
              Deploy Your Lead Pipeline Today
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Deploy your WAV: Outreach instance in 120 seconds. Ingest prospect registers, run SMTP email sequences, and inspect delivery stats.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex h-11 items-center justify-center rounded-none bg-primary px-6 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-primary-hover transition-colors"
              >
                Start Free Trial
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-none border border-border bg-background hover:bg-border/20 px-6 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors"
              >
                Schedule System Demo
              </Link>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-4">
              Instant activation — 14-day evaluation period
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
