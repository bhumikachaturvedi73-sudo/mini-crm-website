"use client";

import { useState } from "react";
import { 
  Users, BarChart2, CheckSquare, Plus, Search, Bell, 
  ChevronRight, Filter, TrendingUp, DollarSign, Target, Award,
  ArrowUpRight, Mail, Phone, Calendar
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Kanban mock data
interface KanbanCard {
  id: string;
  name: string;
  company: string;
  value: string;
  status: "new" | "contacted" | "meeting" | "won";
  email: string;
  phone: string;
}

const initialLeads: KanbanCard[] = [
  { id: "1", name: "Sarah Connor", company: "Cyberdyne Systems", value: "$12,500", status: "new", email: "sarah@cyberdyne.io", phone: "+1 (555) 019-2831" },
  { id: "2", name: "Bruce Wayne", company: "Wayne Enterprises", value: "$45,000", status: "contacted", email: "bruce@waynecorp.com", phone: "+1 (555) 777-8888" },
  { id: "3", name: "Tony Stark", company: "Stark Industries", value: "$85,000", status: "meeting", email: "tony@stark.com", phone: "+1 (555) 300-4666" },
  { id: "4", name: "Peter Parker", company: "Daily Bugle", value: "$1,200", status: "new", email: "peter.parker@bugle.com", phone: "+1 (555) 124-9000" },
  { id: "5", name: "Diana Prince", company: "Themyscira Exports", value: "$28,000", status: "won", email: "diana@themyscira.gov", phone: "+1 (555) 999-1111" },
  { id: "6", name: "Clark Kent", company: "Daily Planet", value: "$5,500", status: "contacted", email: "clark@dailyplanet.com", phone: "+1 (555) 321-4567" },
];

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState<"funnel" | "analytics" | "clients">("funnel");
  const [leads, setLeads] = useState<KanbanCard[]>(initialLeads);
  const [clientFilter, setClientFilter] = useState<"all" | "high" | "low">("all");
  const [metricType, setMetricType] = useState<"revenue" | "conversion">("revenue");

  // Lead Creation logic for interactivity
  const addMockLead = () => {
    const names = ["Arthur Dent", "Trillian Astra", "Ford Prefect", "Zaphod Beeblebrox"];
    const companies = ["Heart of Gold Inc", "Megadodo Publications", "Sirius Cybernetics", "Betelgeuse Solutions"];
    const values = ["$4,200", "$42,000", "$8,400", "$150,000"];
    const statuses: Array<"new" | "contacted" | "meeting" | "won"> = ["new", "contacted", "meeting", "won"];

    const randIdx = Math.floor(Math.random() * names.length);
    const newLead: KanbanCard = {
      id: Date.now().toString(),
      name: names[randIdx],
      company: companies[Math.floor(Math.random() * companies.length)],
      value: values[Math.floor(Math.random() * values.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      email: `${names[randIdx].toLowerCase().replace(" ", ".")}@galaxy.net`,
      phone: "+42 (0) 4242-4242"
    };

    setLeads([newLead, ...leads]);
  };

  // Move Lead Status
  const advanceLead = (id: string) => {
    setLeads(leads.map(lead => {
      if (lead.id === id) {
        let nextStatus: "new" | "contacted" | "meeting" | "won" = lead.status;
        if (lead.status === "new") nextStatus = "contacted";
        else if (lead.status === "contacted") nextStatus = "meeting";
        else if (lead.status === "meeting") nextStatus = "won";
        return { ...lead, status: nextStatus };
      }
      return lead;
    }));
  };

  return (
    <div className="w-full rounded-none border border-border bg-card text-card-foreground shadow-none overflow-hidden max-w-5xl mx-auto">
      
      {/* Top Header Controls */}
      <div className="flex h-14 items-center justify-between border-b border-border px-4 lg:px-6 bg-background/50">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-amber-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
          </div>
          <span className="hidden sm:inline text-xs font-semibold text-muted-foreground ml-2 px-2.5 py-0.5 rounded-none bg-border/40 font-mono">
            https://dashboard.wav-crm.io
          </span>
        </div>

        {/* Dashboard Tabs switcher */}
        <div className="flex bg-border/20 rounded-none p-0.5">
          <button
            onClick={() => setActiveTab("funnel")}
            className={`px-3 py-1 text-xs font-semibold rounded-none transition-all cursor-pointer ${
              activeTab === "funnel"
                ? "bg-background text-primary"
                : "text-muted hover:text-foreground"
            }`}
          >
            Pipeline Funnel
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-3 py-1 text-xs font-semibold rounded-none transition-all cursor-pointer ${
              activeTab === "analytics"
                ? "bg-background text-primary"
                : "text-muted hover:text-foreground"
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab("clients")}
            className={`px-3 py-1 text-xs font-semibold rounded-none transition-all cursor-pointer ${
              activeTab === "clients"
                ? "bg-background text-primary"
                : "text-muted hover:text-foreground"
            }`}
          >
            Client Book
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Bell className="h-4 w-4 text-muted hover:text-foreground cursor-pointer" />
          <div className="h-7 w-7 rounded-full bg-primary text-black font-extrabold text-xs flex items-center justify-center">
            JD
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <div className="grid grid-cols-1 md:grid-cols-6 min-h-[460px] bg-background/30">
        
        {/* Navigation Sidebar */}
        <aside className="hidden md:flex flex-col border-r border-border p-4 gap-2 md:col-span-1 bg-background/50">
          <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase px-2 mb-2">OPERATOR MENU</span>
          <button className="flex items-center gap-2.5 px-3 py-2 rounded-none text-xs font-semibold bg-primary/10 text-primary border-l-2 border-primary w-full text-left">
            <Users className="h-4 w-4" /> Pipeline
          </button>
          <button className="flex items-center gap-2.5 px-3 py-2 rounded-none text-xs font-semibold text-muted hover:bg-border/20 w-full text-left transition-colors border-l-2 border-transparent">
            <BarChart2 className="h-4 w-4" /> Reports
          </button>
          <button className="flex items-center gap-2.5 px-3 py-2 rounded-none text-xs font-semibold text-muted hover:bg-border/20 w-full text-left transition-colors border-l-2 border-transparent">
            <CheckSquare className="h-4 w-4" /> Tasks
          </button>
          <div className="mt-auto p-3 rounded-none bg-primary/5 border border-primary/20 text-center">
            <h4 className="font-bold text-[11px] text-foreground uppercase tracking-wider">Interactive Live</h4>
            <p className="text-[9px] text-muted mt-1 leading-normal">Click deals to advance stages or add new records.</p>
          </div>
        </aside>

        {/* Dynamic Display Panel */}
        <main className="p-4 lg:p-6 md:col-span-5 flex flex-col gap-4">
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Funnel Kanban Board */}
            {activeTab === "funnel" && (
              <motion.div
                key="funnel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                      Active Deals Pipeline
                      <span className="text-xs font-normal text-muted-foreground">({leads.length} active deals)</span>
                    </h3>
                    <p className="text-xs text-muted">Track leads from initial contact to successful closure.</p>
                  </div>
                  <button
                    onClick={addMockLead}
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-none bg-primary hover:bg-primary-hover px-3 py-1.5 text-xs font-semibold text-black shadow-none transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Deal
                  </button>
                </div>

                {/* Pipeline Stages */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-2">
                  {(["new", "contacted", "meeting", "won"] as const).map((stage) => {
                    const stageLeads = leads.filter(l => l.status === stage);
                    const stageSum = stageLeads.reduce((acc, curr) => acc + parseInt(curr.value.replace(/[^0-9]/g, "")), 0);
                    
                    const stageLabels = {
                      new: { name: "New Leads", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
                      contacted: { name: "Contacted", color: "bg-amber-500/10 text-warning border-amber-500/20" },
                      meeting: { name: "Meeting Set", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
                      won: { name: "Closed Won", color: "bg-primary/10 text-primary border-primary/20" }
                    };

                    return (
                      <div key={stage} className="flex flex-col gap-2 rounded-none bg-card/40 border border-border p-3">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-none border ${stageLabels[stage].color}`}>
                            {stageLabels[stage].name}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-semibold">
                            ${stageSum.toLocaleString()}
                          </span>
                        </div>

                        {/* Leads Cards Container */}
                        <div className="flex flex-col gap-2 min-h-[220px] max-h-[280px] overflow-y-auto pr-1">
                          {stageLeads.length === 0 ? (
                            <div className="h-full flex items-center justify-center border border-dashed border-border rounded-none p-4 text-center">
                              <span className="text-[10px] text-muted">No deals</span>
                            </div>
                          ) : (
                            stageLeads.map((lead) => (
                              <div
                                key={lead.id}
                                onClick={() => advanceLead(lead.id)}
                                className="group relative flex flex-col p-2.5 rounded-none bg-card border border-border/80 shadow-none hover:border-primary/40 cursor-pointer transition-all hover:-translate-y-0.5"
                                title="Click to advance stage"
                              >
                                <span className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                                  {lead.name}
                                </span>
                                <span className="text-[10px] text-muted">{lead.company}</span>
                                <div className="mt-2 flex items-center justify-between border-t border-border/40 pt-1.5">
                                  <span className="text-[10px] font-bold text-foreground/80">{lead.value}</span>
                                  {lead.status !== "won" && (
                                    <span className="text-[9px] text-primary flex items-center font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                      Next <ChevronRight className="h-2.5 w-2.5" />
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Tab 2: Analytics Line Charts */}
            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                      Analytics Reports
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </h3>
                    <p className="text-xs text-muted">Real-time statistics regarding your pipeline conversion.</p>
                  </div>

                  {/* Toggle Analytics Graph Type */}
                  <div className="flex bg-border/20 rounded-none p-0.5">
                    <button
                      onClick={() => setMetricType("revenue")}
                      className={`px-3 py-1 text-xs font-semibold rounded-none transition-all cursor-pointer ${
                        metricType === "revenue"
                          ? "bg-background text-primary"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      Revenue Growth
                    </button>
                    <button
                      onClick={() => setMetricType("conversion")}
                      className={`px-3 py-1 text-xs font-semibold rounded-none transition-all cursor-pointer ${
                        metricType === "conversion"
                          ? "bg-background text-primary"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      Conversion Rate
                    </button>
                  </div>
                </div>

                {/* Scorecards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-none border border-border p-3.5 bg-card/60 flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-muted uppercase">Monthly Revenue</span>
                    <span className="text-base lg:text-lg font-bold text-foreground">$148,250</span>
                    <span className="text-[9px] text-primary flex items-center font-medium">
                      +18.4% <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="rounded-none border border-border p-3.5 bg-card/60 flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-muted uppercase">Closed Deals</span>
                    <span className="text-base lg:text-lg font-bold text-foreground">42 Deals</span>
                    <span className="text-[9px] text-primary flex items-center font-medium">
                      +8.2% <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="rounded-none border border-border p-3.5 bg-card/60 flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-muted uppercase">Conversion Avg.</span>
                    <span className="text-base lg:text-lg font-bold text-foreground">24.5%</span>
                    <span className="text-[9px] text-primary flex items-center font-medium">
                      +3.1% <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>

                {/* SVG Chart Visualization */}
                <div className="rounded-none border border-border p-4 bg-card/30 flex items-center justify-center relative min-h-[220px]">
                  {metricType === "revenue" ? (
                    <svg viewBox="0 0 500 200" className="w-full h-full stroke-primary fill-none overflow-visible">
                      {/* Grid Lines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      
                      {/* Interactive Area Gradient */}
                      <path
                        d="M0 160 Q 100 130, 200 140 T 300 70 T 400 60 T 500 20 L 500 200 L 0 200 Z"
                        fill="rgba(166,255,0,0.03)"
                        stroke="none"
                      />
                      {/* Lines */}
                      <path
                        d="M0 160 Q 100 130, 200 140 T 300 70 T 400 60 T 500 20"
                        strokeWidth="3.5"
                        strokeLinecap="square"
                        className="stroke-primary"
                      />
                      {/* Accent Points */}
                      <circle cx="200" cy="140" r="5" className="fill-primary stroke-background" strokeWidth="2" />
                      <circle cx="300" cy="70" r="5" className="fill-primary stroke-background" strokeWidth="2" />
                      <circle cx="500" cy="20" r="5" className="fill-primary stroke-background" strokeWidth="2" />
                      
                      {/* Tooltip mockup */}
                      <g transform="translate(265, 25)" className="opacity-95 shadow-none">
                        <rect width="70" height="30" rx="0" fill="var(--card)" stroke="var(--border)" strokeWidth="1" />
                        <text x="35" y="18" fill="var(--foreground)" fontSize="9" fontWeight="bold" textAnchor="middle">
                          Q3: $92k
                        </text>
                      </g>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 500 200" className="w-full h-full stroke-primary fill-none overflow-visible">
                      {/* Grid Lines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#2a2e3b" strokeWidth="1" strokeOpacity="0.5" />
                      
                      {/* Bars Mock */}
                      <rect x="30" y="80" width="25" height="120" rx="0" fill="rgba(166,255,0,0.1)" stroke="var(--primary)" strokeWidth="1.5" />
                      <rect x="110" y="110" width="25" height="90" rx="0" fill="rgba(166,255,0,0.1)" stroke="var(--primary)" strokeWidth="1.5" />
                      <rect x="190" y="60" width="25" height="140" rx="0" fill="rgba(166,255,0,0.5)" stroke="var(--primary)" strokeWidth="1.5" />
                      <rect x="270" y="100" width="25" height="100" rx="0" fill="rgba(166,255,0,0.1)" stroke="var(--primary)" strokeWidth="1.5" />
                      <rect x="350" y="40" width="25" height="160" rx="0" fill="rgba(166,255,0,0.1)" stroke="var(--primary)" strokeWidth="1.5" />
                      <rect x="430" y="20" width="25" height="180" rx="0" fill="rgba(166,255,0,0.1)" stroke="var(--primary)" strokeWidth="1.5" />
                    </svg>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Detailed Client Directory */}
            {activeTab === "clients" && (
              <motion.div
                key="clients"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">Client Directory</h3>
                    <p className="text-xs text-muted">Complete profiles and communications directory.</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Filter className="h-3.5 w-3.5 text-muted" />
                    <select
                      value={clientFilter}
                      onChange={(e) => setClientFilter(e.target.value as any)}
                      className="bg-card border border-border rounded-none text-xs font-semibold py-1 px-2.5 text-foreground focus:outline-none"
                    >
                      <option value="all">Show All Values</option>
                      <option value="high">High Tier (&gt; $20k)</option>
                      <option value="low">Starter Tier (&lt; $20k)</option>
                    </select>
                  </div>
                </div>

                {/* Table representation */}
                <div className="overflow-x-auto rounded-none border border-border bg-card/60">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-border/30 border-b border-border/80 font-bold">
                        <th className="p-3">Name / Company</th>
                        <th className="p-3 hidden sm:table-cell">Contact Details</th>
                        <th className="p-3">Deal Value</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads
                        .filter(lead => {
                          const val = parseInt(lead.value.replace(/[^0-9]/g, ""));
                          if (clientFilter === "high") return val >= 20000;
                          if (clientFilter === "low") return val < 20000;
                          return true;
                        })
                        .map((lead) => (
                          <tr key={lead.id} className="border-b border-border/40 hover:bg-border/10 transition-colors">
                            <td className="p-3">
                              <div className="font-semibold text-foreground">{lead.name}</div>
                              <div className="text-[10px] text-muted">{lead.company}</div>
                            </td>
                            <td className="p-3 hidden sm:table-cell">
                              <div className="flex items-center gap-1.5 text-muted-foreground">
                                <Mail className="h-3 w-3" /> {lead.email}
                              </div>
                              <div className="flex items-center gap-1.5 text-muted-foreground mt-0.5">
                                <Phone className="h-3 w-3" /> {lead.phone}
                              </div>
                            </td>
                            <td className="p-3">
                              <span className="font-bold text-foreground">{lead.value}</span>
                              <div className="text-[9px] text-primary uppercase font-semibold">Active Pipeline</div>
                            </td>
                            <td className="p-3 text-right">
                              <span className="inline-flex px-2 py-0.5 rounded-none bg-primary/10 text-primary font-bold text-[9px] hover:bg-primary/20 cursor-pointer">
                                Open File
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
