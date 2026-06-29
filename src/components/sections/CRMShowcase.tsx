"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  location: string;
  score: number;
  status: "new" | "contacted" | "replied" | "interested";
  industry: string;
  value: string;
}

export default function CRMShowcase() {
  const [leads, setLeads] = useState<Lead[]>([
    { id: "1", name: "New Modern English School", location: "Thane", score: 91, status: "new", industry: "Education", value: "₹1,20,000" },
    { id: "2", name: "Happy Home English School", location: "Thane", score: 91, status: "new", industry: "Education", value: "₹95,000" },
    { id: "3", name: "Sri Kalgidhar Mission High School", location: "Mumbai", score: 88, status: "new", industry: "Education", value: "₹1,50,000" },
    { id: "4", name: "Jilly & Johny Preschool", location: "Mumbai", score: 96, status: "contacted", industry: "Preschool", value: "₹60,000" },
    { id: "5", name: "Gurukul Vidyapeeth High School", location: "Pune", score: 98, status: "replied", industry: "Education", value: "₹2,10,000" },
    { id: "6", name: "Panchshil Public School", location: "Navi Mumbai", score: 94, status: "interested", industry: "Education", value: "₹1,80,000" },
  ]);

  const [smtpCount, setSmtpCount] = useState(350);

  // HTML5 Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Lead["status"]) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    
    setLeads(prevLeads =>
      prevLeads.map(lead => {
        if (lead.id === id) {
          // If moving from 'new' to 'contacted', simulate SMTP send!
          if (lead.status === "new" && targetStatus === "contacted") {
            setSmtpCount(c => Math.min(500, c + 15));
          }
          return { ...lead, status: targetStatus };
        }
        return lead;
      })
    );
  };

  const getLeadsByStatus = (status: Lead["status"]) => {
    return leads.filter(l => l.status === status);
  };

  const getColumnBorderColor = (status: Lead["status"]) => {
    switch (status) {
      case "new": return "#3b82f6";
      case "contacted": return "#f97316";
      case "replied": return "#06b6d4";
      case "interested": return "#a6ff00";
    }
  };

  const getColumnDotColor = (status: Lead["status"]) => {
    return getColumnBorderColor(status);
  };

  const columns: { key: Lead["status"]; label: string }[] = [
    { key: "new", label: "New Leads" },
    { key: "contacted", label: "Contacted" },
    { key: "replied", label: "Replied" },
    { key: "interested", label: "Interested" },
  ];

  return (
    <section 
      style={{ backgroundColor: "#0a0b0f", borderBottom: "1px solid #2a2e3b", paddingTop: "2.5rem" }}
      className="section-padding"
    >
      <div className="container-wav">

        {/* Kanban Board Mock UI */}
        <div style={{
          backgroundColor: "#1c202b",
          border: "1px solid #2a2e3b",
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}>
          {/* Mock App Toolbar */}
          <div style={{
            padding: "1rem 1.5rem",
            backgroundColor: "#151720",
            borderBottom: "1px solid #2a2e3b",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                backgroundColor: "#a6ff00",
                color: "#000",
                fontFamily: '"Inter", sans-serif',
                fontWeight: 900,
                fontSize: "0.875rem",
                width: "28px",
                height: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>W</div>
              <span style={{ fontSize: "0.9375rem", fontWeight: 800, color: "#f0f2f7" }}>
                WAV CRM <span style={{ color: "#525866", fontWeight: 400, marginLeft: "0.5rem" }}>/ Lead Pipeline</span>
              </span>
            </div>

            {/* Filter Search Bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}>
                <Search size={14} color="#525866" style={{ position: "absolute", left: "10px" }} />
                <input
                  type="text"
                  placeholder="Search leads..."
                  disabled
                  style={{
                    backgroundColor: "#1c202b",
                    border: "1px solid #2a2e3b",
                    padding: "6px 10px 6px 30px",
                    fontSize: "0.8125rem",
                    color: "#8a93a8",
                    width: "200px",
                    outline: "none",
                  }}
                />
              </div>
              <div style={{
                fontSize: "0.6875rem",
                backgroundColor: "rgba(166, 255, 0, 0.1)",
                border: "1px solid rgba(166, 255, 0, 0.2)",
                color: "#a6ff00",
                padding: "6px 12px",
                fontWeight: 700,
                letterSpacing: "0.05em"
              }}>
                DRAG CARDS TO PROGRESS DEAL STATE
              </div>
            </div>
          </div>

          {/* Kanban Columns Grid */}
          <div style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            padding: "1.5rem",
            gap: "1.25rem",

            backgroundColor: "#181b25",
          }}>
            {columns.map(col => (
              <div
                key={col.key}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, col.key)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#1c202b",
                  border: "1px solid #2a2e3b",
                  padding: "1rem",
                  height: "100%",
                }}
              >
                {/* Column Title */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: "0.75rem",
                  borderBottom: `2px solid ${getColumnBorderColor(col.key)}`,
                  marginBottom: "1rem",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: getColumnDotColor(col.key) }} />
                    <span style={{ fontSize: "0.8125rem", fontWeight: 800, color: "#f0f2f7", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {col.label}
                    </span>
                  </div>
                  <span style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    padding: "2px 6px",
                    color: "#8a93a8",
                  }}>
                    {getLeadsByStatus(col.key).length}
                  </span>
                </div>

                {/* Column Body - Cards list */}
                <div style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",

                  minHeight: "150px",
                }}>
                  <AnimatePresence mode="popLayout">
                    {getLeadsByStatus(col.key).map(lead => (
                      <motion.div
                        key={lead.id}
                        layoutId={`crm-card-${lead.id}`}
                        layout
                        draggable
                        onDragStart={(e) => handleDragStart(e as any, lead.id)}
                        whileHover={{ y: -3, borderColor: "rgba(166, 255, 0, 0.4)", boxShadow: "0 10px 20px -10px rgba(0,0,0,0.5)" }}
                        whileDrag={{ scale: 1.03, boxShadow: "0 20px 30px -10px rgba(0,0,0,0.7)" }}
                        style={{
                          backgroundColor: "#151720",
                          border: "1px solid #2a2e3b",
                          padding: "1rem",
                          cursor: "grab",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.5rem",
                          userSelect: "none",
                        }}
                      >
                        {/* Card Header */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                          <span style={{
                            fontSize: "0.625rem",
                            fontWeight: 700,
                            fontFamily: '"JetBrains Mono", monospace',
                            color: getColumnBorderColor(lead.status),
                            backgroundColor: `${getColumnBorderColor(lead.status)}15`,
                            padding: "2px 6px",
                            borderRadius: "0px",
                          }}>
                            {lead.industry}
                          </span>
                          <span style={{
                            fontSize: "0.6875rem",
                            fontWeight: 800,
                            backgroundColor: "rgba(166, 255, 0, 0.15)",
                            color: "#a6ff00",
                            padding: "2px 6px",
                          }}>
                            Score {lead.score}
                          </span>
                        </div>

                        {/* Card Title */}
                        <h4 style={{
                          fontFamily: '"Inter", sans-serif',
                          fontWeight: 700,
                          fontSize: "0.875rem",
                          color: "#f0f2f7",
                          margin: 0,
                          lineHeight: 1.35,
                        }}>
                          {lead.name}
                        </h4>

                        {/* Card Footer info */}
                        <div style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: "0.75rem",
                          color: "#525866",
                          marginTop: "0.25rem",
                          borderTop: "1px solid rgba(255, 255, 255, 0.03)",
                          paddingTop: "0.5rem",
                        }}>
                          <span>📍 {lead.location}</span>
                          <span style={{ fontWeight: 700, color: "#8a93a8" }}>{lead.value}</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Empty state visual helper */}
                  {getLeadsByStatus(col.key).length === 0 && (
                    <div style={{
                      flex: 1,
                      border: "2px dashed rgba(255, 255, 255, 0.02)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#525866",
                      fontSize: "0.75rem",
                      minHeight: "100px",
                      textAlign: "center",
                      padding: "1rem",
                    }}>
                      Drag leads here
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Header Section — below the pipeline */}
        <div style={{ marginTop: "3rem" }}>
          <div>
            <div className="wav-eyebrow" style={{ color: "#a6ff00", marginBottom: "0.75rem" }}>Interactive Product Demo</div>
            <h2 className="wav-h2" style={{ color: "#f0f2f7", margin: 0 }}>
              Try the WAV CRM Deal Pipeline
            </h2>
            <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "560px", lineHeight: 1.7, marginTop: "0.75rem" }}>
              Experience the exact CRM deal pipeline we deploy for B2B businesses. Drag and drop school leads across negotiation stages to simulate outreach tracking!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
