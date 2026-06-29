"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, ShoppingCart, TrendingUp, BookOpen, Package, Layers, 
  Users, User, Phone, Sun, Languages, LogOut, Mic, MicOff, 
  Upload, AlertTriangle, ChevronDown, CheckCircle, FileText, ArrowLeft
} from "lucide-react";

interface InvoiceItem {
  name: string;
  qty: string;
  price: string;
  matched: boolean;
}

export default function ERPShowcase() {
  const [activeMenu, setActiveMenu] = useState<"sales" | "import">("sales");
  
  // Voice Modal State
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceLog, setVoiceLog] = useState<string>("Listening for your order...");
  const [voiceStep, setVoiceStep] = useState(0);
  const [cartItems, setCartItems] = useState<{ id: string; name: string; qty: string; price: number }[]>([
    { id: "1", name: "Rice", qty: "87 KG", price: 4350 }
  ]);

  // Import State
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [extractedItems, setExtractedItems] = useState<InvoiceItem[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Voice Simulator loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isListening) {
      if (voiceStep === 0) {
        setVoiceLog("Listening for your order...");
        timer = setTimeout(() => {
          setVoiceStep(1);
          setVoiceLog('Voice recognized: "Add 10 kg Basmati Rice..."');
          setCartItems(prev => [
            ...prev,
            { id: "v1", name: "Basmati Rice", qty: "10 KG", price: 950 }
          ]);
        }, 2200);
      } else if (voiceStep === 1) {
        timer = setTimeout(() => {
          setVoiceStep(2);
          setVoiceLog('Voice recognized: "...and 5 liters Fortune Sunflower Oil"');
          setCartItems(prev => [
            ...prev,
            { id: "v2", name: "Fortune Sunflower Oil", qty: "5 Liters", price: 780 }
          ]);
        }, 2000);
      } else if (voiceStep === 2) {
        timer = setTimeout(() => {
          setIsListening(false);
          setVoiceLog("Items processed successfully.");
          setVoiceStep(0);
        }, 1800);
      }
    }
    return () => clearTimeout(timer);
  }, [isListening, voiceStep]);

  // Scan simulation
  const startScanning = () => {
    setIsScanning(true);
    setScanStep(0);
    setExtractedItems([]);
    
    setTimeout(() => setScanStep(1), 1000);
    setTimeout(() => setScanStep(2), 2000);
    setTimeout(() => {
      setExtractedItems([
        { name: "Jeera Masala Rice", qty: "25 kg", price: "₹2,100", matched: true },
        { name: "Fortune Soyabean Oil", qty: "15 L", price: "₹1,950", matched: true },
        { name: "Washing Powder Surf Excel", qty: "5 kg", price: "₹650", matched: true },
        { name: "Organic Jaggery Powder", qty: "3 kg", price: "₹210", matched: false }
      ]);
      setIsScanning(false);
    }, 3200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      startScanning();
    }
  };

  return (
    <section 
      style={{ backgroundColor: "#0c0d12", borderTop: "1px solid #1f222e", borderBottom: "1px solid #1f222e" }}
      className="section-padding"
    >
      <div className="container-wav">
        {/* Intro Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div className="wav-eyebrow" style={{ color: "#16a34a", marginBottom: "0.75rem" }}>WAV Kirana ERP Product Demo</div>
          <h2 className="wav-h2" style={{ color: "#f0f2f7", margin: 0 }}>
            WAV Kirana ERP Interface
          </h2>
          <p style={{ color: "#8a93a8", fontSize: "0.9375rem", maxWidth: "600px", lineHeight: 1.7, marginTop: "0.75rem" }}>
            Experience the exact user interface and automation features we deploy for modern shop owners. Navigate between the POS Voice Billing simulator and the AI Smart Import page.
          </p>
        </div>

        {/* Outer Shell for ShopSmart AI */}
        <div style={{
          backgroundColor: "#0c0d12",
          border: "1px solid #1f222e",
          borderRadius: "8px",
          overflow: "hidden",
          width: "100%",
          minHeight: "650px",
          display: "flex",
          flexDirection: "column",
          position: "relative"
        }}>
          {/* Main App Layout */}
          <div style={{ display: "flex", flex: 1, minHeight: "600px" }}>
            
            {/* Sidebar Navigation */}
            <div style={{
              width: "240px",
              backgroundColor: "#06070a",
              borderRight: "1px solid #1f222e",
              display: "flex",
              flexDirection: "column",
              padding: "1.25rem 0.75rem",
              justifyContent: "space-between",
              flexShrink: 0
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {/* Branding */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 0.5rem" }}>
                  <div style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "6px",
                    backgroundColor: "rgba(22, 163, 74, 0.15)",
                    border: "1px solid rgba(22, 163, 74, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#16a34a"
                  }}>
                    🏪
                  </div>
                  <div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 800, color: "#f0f2f7" }}>ShopSmart AI</div>
                    <div style={{ fontSize: "0.6875rem", color: "#525866" }}>AI-Powered Shop Management</div>
                  </div>
                </div>

                {/* Nav Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {/* Daily Work Group */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <span style={{ fontSize: "0.6875rem", color: "#525866", fontWeight: 700, textTransform: "uppercase", paddingLeft: "0.75rem", marginBottom: "0.25rem" }}>Daily Work</span>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <Home size={15} /> Home
                    </button>
                    <button 
                      onClick={() => setActiveMenu("sales")}
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "10px", 
                        width: "100%", 
                        padding: "8px 12px", 
                        border: "none", 
                        backgroundColor: activeMenu === "sales" ? "rgba(22, 163, 74, 0.08)" : "transparent", 
                        color: activeMenu === "sales" ? "#16a34a" : "#8a93a8", 
                        fontSize: "0.8125rem", 
                        fontWeight: 700, 
                        textAlign: "left",
                        cursor: "pointer" 
                      }}
                    >
                      <ShoppingCart size={15} /> Sales POS
                    </button>
                    <button 
                      onClick={() => setActiveMenu("import")}
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "10px", 
                        width: "100%", 
                        padding: "8px 12px", 
                        border: "none", 
                        backgroundColor: activeMenu === "import" ? "rgba(22, 163, 74, 0.08)" : "transparent", 
                        color: activeMenu === "import" ? "#16a34a" : "#8a93a8", 
                        fontSize: "0.8125rem", 
                        fontWeight: 700, 
                        textAlign: "left",
                        cursor: "pointer" 
                      }}
                    >
                      <Upload size={15} /> Smart AI Import
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <TrendingUp size={15} /> Purchases
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <BookOpen size={15} /> Credit
                    </button>
                  </div>

                  {/* Setup / Lists Group */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <span style={{ fontSize: "0.6875rem", color: "#525866", fontWeight: 700, textTransform: "uppercase", paddingLeft: "0.75rem", marginBottom: "0.25rem" }}>Setup / Lists</span>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <Package size={15} /> Items / Stock
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <Layers size={15} /> Categories
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <Users size={15} /> Suppliers / Parties
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <User size={15} /> Customers
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#8a93a8", fontSize: "0.8125rem", fontWeight: 500, cursor: "default" }}>
                      <Phone size={15} /> Contacts
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", borderTop: "1px solid #1f222e", paddingTop: "1rem" }}>
                {/* Theme buttons */}
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button style={{ flex: 1, height: "32px", border: "1px solid #1f222e", backgroundColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "#8a93a8", cursor: "default" }}>
                    <Sun size={14} />
                  </button>
                  <button style={{ flex: 1, height: "32px", border: "1px solid #1f222e", backgroundColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "#8a93a8", cursor: "default" }}>
                    <Languages size={14} />
                  </button>
                </div>
                
                {/* Profile logout */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0 0.25rem" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#2a2e3b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6875rem", color: "#f0f2f7" }}>
                      K
                    </div>
                    <span style={{ fontSize: "0.8125rem", color: "#f0f2f7", fontWeight: 600 }}>My Account</span>
                  </div>
                  <button style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%", padding: "8px 12px", border: "none", backgroundColor: "transparent", color: "#ef4444", fontSize: "0.8125rem", fontWeight: 500, cursor: "default", textAlign: "left" }}>
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Main Application Interface */}
            <div style={{ flex: 1, padding: "1.5rem 2rem", display: "flex", flexDirection: "column", overflowY: "auto" }}>
              
              {activeMenu === "sales" ? (
                /* POINT OF SALE PAGE */
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", flex: 1 }}>
                  {/* Page Title Row */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <ShoppingCart size={18} color="#16a34a" />
                      <h3 style={{ margin: 0, fontSize: "1.125rem", color: "#f0f2f7", fontWeight: 700 }}>Point of Sale</h3>
                    </div>
                    
                    {/* Trigger Voice billing */}
                    <button
                      onClick={() => {
                        setCartItems([{ id: "1", name: "Rice", qty: "87 KG", price: 4350 }]);
                        setIsListening(true);
                        setVoiceStep(0);
                        setShowVoiceModal(true);
                      }}
                      style={{
                        backgroundColor: "#16a34a",
                        color: "#fff",
                        border: "none",
                        padding: "8px 16px",
                        fontSize: "0.8125rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      <Mic size={14} /> Simulate Voice Billing
                    </button>
                  </div>

                  {/* POS Main Grid */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem", flex: 1 }}>
                    {/* Inventory Items selector list */}
                    <div style={{ border: "1px solid #1f222e", backgroundColor: "#06070a", padding: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                      <span style={{ fontSize: "0.75rem", color: "#525866", fontWeight: 700 }}>Select Items</span>
                      <input
                        type="text"
                        placeholder="Search items..."
                        disabled
                        style={{
                          backgroundColor: "#0c0d12",
                          border: "1px solid #1f222e",
                          padding: "8px 12px",
                          fontSize: "0.8125rem",
                          color: "#8a93a8",
                          outline: "none"
                        }}
                      />
                      <div style={{
                        padding: "12px",
                        border: "1px solid #1f222e",
                        backgroundColor: "#0c0d12",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}>
                        <div>
                          <div style={{ fontSize: "0.8125rem", color: "#f0f2f7", fontWeight: 600 }}>Rice</div>
                          <span style={{ fontSize: "0.6875rem", color: "#16a34a", fontWeight: 700 }}>₹50 <span style={{ color: "#525866" }}>• 87 KG</span></span>
                        </div>
                        <span style={{ fontSize: "0.75rem", color: "#525866" }}>In stock</span>
                      </div>
                    </div>

                    {/* Right Cart Section */}
                    <div style={{ border: "1px solid #1f222e", backgroundColor: "#06070a", padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ borderBottom: "1px solid #1f222e", paddingBottom: "0.5rem", marginBottom: "0.75rem", display: "flex", justifyContent: "space-between" }}>
                          <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#f0f2f7" }}>Items List</span>
                          <span style={{ fontSize: "0.75rem", color: "#16a34a" }}>{cartItems.length} items</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                          {cartItems.map(item => (
                            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px", backgroundColor: "#0c0d12", border: "1px solid #1f222e" }}>
                              <div>
                                <span style={{ fontSize: "0.8125rem", color: "#f0f2f7", fontWeight: 600 }}>{item.name}</span>
                                <div style={{ fontSize: "0.6875rem", color: "#8a93a8" }}>{item.qty}</div>
                              </div>
                              <span style={{ fontSize: "0.8125rem", color: "#16a34a", fontWeight: 700 }}>₹{item.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div style={{ borderTop: "1px solid #1f222e", paddingTop: "0.75rem", marginTop: "1rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", fontWeight: 800, color: "#f0f2f7" }}>
                          <span>Total</span>
                          <span style={{ color: "#16a34a" }}>₹{cartItems.reduce((acc, c) => acc + c.price, 0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ACTIVE VOICE BILLING POPUP MODAL (Matching Screenshot 1) */}
                  <AnimatePresence>
                    {showVoiceModal && (
                      <div style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.7)",
                        backdropFilter: "blur(4px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 100,
                        padding: "1rem"
                      }}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          style={{
                            width: "100%",
                            maxWidth: "520px",
                            backgroundColor: "#10121a",
                            border: "1px solid #1f222e",
                            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
                            display: "flex",
                            flexDirection: "column",
                            position: "relative"
                          }}
                        >
                          {/* Close button top right */}
                          <button
                            onClick={() => setShowVoiceModal(false)}
                            style={{
                              position: "absolute",
                              top: "1.25rem",
                              right: "1.25rem",
                              backgroundColor: "transparent",
                              border: "none",
                              color: "#8a93a8",
                              cursor: "pointer",
                            }}
                          >
                            ✕
                          </button>

                          {/* Modal Header */}
                          <div style={{ padding: "1.5rem 1.75rem", borderBottom: "1px solid #1f222e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                              <h4 style={{ margin: 0, fontSize: "1rem", color: "#f0f2f7", fontWeight: 800 }}>Review Voice Items</h4>
                              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
                                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: isListening ? "#16a34a" : "#ef4444", display: "inline-block" }}></span>
                                <span style={{ fontSize: "0.6875rem", fontWeight: 800, color: isListening ? "#16a34a" : "#ef4444", letterSpacing: "0.08em" }}>
                                  {isListening ? "LISTENING..." : "PAUSED"}
                                </span>
                              </div>
                            </div>

                            {/* Pause / Resume Button */}
                            <button
                              onClick={() => setIsListening(l => !l)}
                              style={{
                                backgroundColor: isListening ? "#ef4444" : "#16a34a",
                                color: "#fff",
                                border: "none",
                                borderRadius: "4px",
                                padding: "6px 12px",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer"
                              }}
                            >
                              {isListening ? (
                                <>
                                  <MicOff size={12} /> Pause
                                </>
                              ) : (
                                <>
                                  <Mic size={12} /> Resume
                                </>
                              )}
                            </button>
                          </div>

                          {/* Modal Body */}
                          <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                            {/* Listening dialog text field */}
                            <div style={{
                              backgroundColor: "#06070a",
                              border: "1px solid #1f222e",
                              padding: "0.75rem 1rem",
                              fontSize: "0.8125rem",
                              color: "#8a93a8",
                              fontFamily: '"Inter", sans-serif',
                              textAlign: "center"
                            }}>
                              {voiceLog}
                            </div>

                            {/* Assistant ready box */}
                            <div style={{
                              border: "1px dashed rgba(22, 163, 74, 0.3)",
                              backgroundColor: "rgba(22, 163, 74, 0.02)",
                              padding: "2.5rem 1.5rem",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                              textAlign: "center",
                            }}>
                              <div style={{
                                width: "42px",
                                height: "42px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(22, 163, 74, 0.08)",
                                border: "1px solid rgba(22, 163, 74, 0.2)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#16a34a",
                                marginBottom: "1rem",
                                animation: isListening ? "voice-wave 0.8s ease-in-out infinite alternate" : "none"
                              }}>
                                <Mic size={18} />
                              </div>
                              <h5 style={{ margin: 0, fontSize: "0.875rem", color: "#f0f2f7", fontWeight: 700 }}>Assistant is Ready</h5>
                              <p style={{ margin: "6px 0 0", fontSize: "0.75rem", color: "#8a93a8", maxWidth: "260px", lineHeight: 1.5 }}>
                                Speak naturally to add items to your list. I'm listening to you.
                              </p>
                            </div>
                          </div>

                          {/* Modal Footer */}
                          <div style={{ padding: "1.25rem 1.75rem", borderTop: "1px solid #1f222e", display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                            <button
                              onClick={() => {
                                setCartItems([]);
                                setShowVoiceModal(false);
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "none",
                                color: "#fff",
                                fontSize: "0.8125rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                padding: "8px 16px"
                              }}
                            >
                              Discard Sale
                            </button>
                            <button
                              onClick={() => setShowVoiceModal(false)}
                              style={{
                                backgroundColor: "#16a34a",
                                color: "#fff",
                                border: "none",
                                borderRadius: "4px",
                                padding: "8px 18px",
                                fontSize: "0.8125rem",
                                fontWeight: 700,
                                cursor: "pointer"
                              }}
                            >
                              + Add Items
                            </button>
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* SMART AI IMPORT PAGE (Matching Screenshot 2) */
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", flex: 1 }}>
                  {/* Back button and page title */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <button 
                      onClick={() => setActiveMenu("sales")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        backgroundColor: "transparent",
                        border: "none",
                        color: "#8a93a8",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        padding: 0
                      }}
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "4px",
                        backgroundColor: "rgba(22, 163, 74, 0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#16a34a"
                      }}>
                        📸
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "1.125rem", color: "#f0f2f7", fontWeight: 700 }}>Smart AI Import</h3>
                        <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "#8a93a8" }}>Upload invoice photo — Gemini AI extracts &amp; structures it</p>
                      </div>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div style={{ display: "flex", borderBottom: "1px solid #1f222e", gap: "1.5rem" }}>
                    <span style={{ padding: "8px 0", color: "#525866", fontSize: "0.8125rem", fontWeight: 600, cursor: "default" }}>Products</span>
                    <span style={{ padding: "8px 0", color: "#525866", fontSize: "0.8125rem", fontWeight: 600, cursor: "default" }}>Purchases</span>
                    <span style={{ 
                      padding: "8px 0", 
                      color: "#16a34a", 
                      fontSize: "0.8125rem", 
                      fontWeight: 700, 
                      borderBottom: "2px solid #16a34a",
                      cursor: "default" 
                    }}>Sales</span>
                  </div>

                  {/* Main container */}
                  <div style={{
                    backgroundColor: "#06070a",
                    border: "1px solid #1f222e",
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.25rem"
                  }}>
                    {/* Receipt Indicator header row */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "6px",
                        backgroundColor: "rgba(22, 163, 74, 0.08)",
                        border: "1px solid rgba(22, 163, 74, 0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#16a34a"
                      }}>
                        <FileText size={18} />
                      </div>
                      <div>
                        <div style={{ fontSize: "0.875rem", fontWeight: 700, color: "#f0f2f7" }}>Sales Import</div>
                        <span style={{ fontSize: "0.75rem", color: "#8a93a8" }}>Import a sales receipt</span>
                      </div>
                    </div>

                    {/* Dotted Upload Drag & Drop Container */}
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => { e.preventDefault(); startScanning(); }}
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        border: "1px dashed rgba(22, 163, 74, 0.3)",
                        backgroundColor: "rgba(22, 163, 74, 0.02)",
                        padding: "2.5rem 1.5rem",
                        textAlign: "center",
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative"
                      }}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        style={{ display: "none" }} 
                        accept="image/*" 
                      />

                      {isScanning ? (
                        /* Scanning loop visual */
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
                          <div style={{
                            width: "32px",
                            height: "32px",
                            border: "2px solid rgba(22, 163, 74, 0.2)",
                            borderTop: "2px solid #16a34a",
                            borderRadius: "50%",
                            animation: "spin 0.8s linear infinite"
                          }}></div>
                          <span style={{ fontSize: "0.8125rem", color: "#f0f2f7", fontWeight: 700 }}>
                            {scanStep === 0 ? "Gemini AI scanning layout..." : scanStep === 1 ? "Extracting line items..." : "Matching items to inventory..."}
                          </span>
                        </div>
                      ) : extractedItems.length > 0 ? (
                        /* Extraction Success Table */
                        <div style={{ width: "100%", textAlign: "left" }} onClick={(e) => e.stopPropagation()}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                            <span style={{ fontSize: "0.8125rem", color: "#16a34a", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                              <CheckCircle size={14} /> Extraction Complete
                            </span>
                            <button
                              onClick={() => setExtractedItems([])}
                              style={{ backgroundColor: "transparent", border: "none", color: "#ef4444", fontSize: "0.75rem", fontWeight: 700, cursor: "pointer" }}
                            >
                              Clear
                            </button>
                          </div>
                          
                          <div style={{ border: "1px solid #1f222e", backgroundColor: "#10121a", overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8125rem" }}>
                              <thead>
                                <tr style={{ backgroundColor: "#06070a", borderBottom: "1px solid #1f222e", textAlign: "left" }}>
                                  <th style={{ padding: "8px 12px", color: "#8a93a8" }}>Item</th>
                                  <th style={{ padding: "8px 12px", color: "#8a93a8" }}>Qty</th>
                                  <th style={{ padding: "8px 12px", color: "#8a93a8" }}>Price</th>
                                  <th style={{ padding: "8px 12px", color: "#8a93a8" }}>Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {extractedItems.map((item, idx) => (
                                  <tr key={idx} style={{ borderBottom: "1px solid #1f222e" }}>
                                    <td style={{ padding: "8px 12px", color: "#f0f2f7", fontWeight: 600 }}>{item.name}</td>
                                    <td style={{ padding: "8px 12px", color: "#8a93a8" }}>{item.qty}</td>
                                    <td style={{ padding: "8px 12px", color: "#16a34a", fontWeight: 700 }}>{item.price}</td>
                                    <td style={{ padding: "8px 12px" }}>
                                      {item.matched ? (
                                        <span style={{ fontSize: "0.6875rem", color: "#16a34a", backgroundColor: "rgba(22, 163, 74, 0.1)", padding: "2px 6px", fontWeight: 700 }}>Matched</span>
                                      ) : (
                                        <span style={{ fontSize: "0.6875rem", color: "#ef4444", backgroundColor: "rgba(239, 68, 68, 0.1)", padding: "2px 6px", fontWeight: 700 }}>Unmatched</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : (
                        /* Default uploader mockup visual */
                        <>
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            backgroundColor: "rgba(22, 163, 74, 0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#16a34a",
                            marginBottom: "0.75rem",
                          }}>
                            <Upload size={18} />
                          </div>
                          <h5 style={{ margin: 0, fontSize: "0.875rem", color: "#f0f2f7", fontWeight: 700 }}>Drag &amp; drop your invoice photo here</h5>
                          <p style={{ margin: "4px 0 0", fontSize: "0.75rem", color: "#8a93a8" }}>
                            Or <span style={{ color: "#16a34a", fontWeight: 700 }}>browse files</span> from your device
                          </p>
                          <span style={{ display: "block", marginTop: "0.75rem", fontSize: "0.6875rem", color: "#525866" }}>
                            Supports JPEG, PNG, WebP up to 10MB
                          </span>
                        </>
                      )}
                    </div>

                    {/* Example Dropdown Accordion */}
                    <div style={{ border: "1px solid #1f222e", backgroundColor: "#06070a" }}>
                      <div 
                        onClick={() => setShowDropdown(d => !d)}
                        style={{
                          padding: "10px 12px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          cursor: "pointer"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ fontSize: "0.8125rem" }}>📄</span>
                          <div>
                            <div style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#f0f2f7" }}>Example Format — Sales Record / Receipt</div>
                            <div style={{ fontSize: "0.6875rem", color: "#8a93a8" }}>See how to write your list for best AI accuracy</div>
                          </div>
                        </div>
                        <ChevronDown size={16} color="#8a93a8" style={{ transform: showDropdown ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
                      </div>
                      
                      {showDropdown && (
                        <div style={{ padding: "12px", borderTop: "1px solid #1f222e", fontSize: "0.75rem", color: "#8a93a8", lineHeight: 1.5 }}>
                          To ensure perfect matches, ensure the receipt image is clear, contains visible product names, quantities (e.g. 5 kg, 2 pcs), and price values.
                          <div 
                            onClick={(e) => { e.stopPropagation(); startScanning(); }}
                            style={{
                              marginTop: "10px",
                              backgroundColor: "rgba(22, 163, 74, 0.15)",
                              color: "#16a34a",
                              textAlign: "center",
                              padding: "6px",
                              fontWeight: 700,
                              cursor: "pointer"
                            }}
                          >
                            Use Sample Receipt to Test AI Import
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Warning Tip Block */}
                    <div style={{
                      backgroundColor: "rgba(245, 158, 11, 0.03)",
                      border: "1px solid rgba(245, 158, 11, 0.2)",
                      padding: "10px 12px",
                      display: "flex",
                      gap: "10px",
                      alignItems: "flex-start"
                    }}>
                      <AlertTriangle size={15} color="#f59e0b" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <p style={{ margin: 0, fontSize: "0.75rem", color: "#f59e0b", lineHeight: 1.4 }}>
                        <span style={{ fontWeight: 700 }}>Tip:</span> After extraction, each AI-detected item name will be matched to your inventory. Items that can't be auto-matched show a red <span style={{ color: "#ef4444", fontWeight: 700 }}>Unmatched</span> badge — fix them before importing.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
