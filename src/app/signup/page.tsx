"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Rocket, Sparkles } from "lucide-react";
import { GithubIcon, GoogleIcon } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
    plan: "professional"
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call timer
    setTimeout(() => {
      setLoading(false);
      // Mock validation
      if (formData.name && formData.email && formData.password.length >= 6) {
        alert("Registration successful! Redirecting to setup onboarding...");
        window.location.href = "/";
      } else {
        setError("Please fill out all fields. Password must be at least 6 characters.");
      }
    }, 1500);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full space-y-6 rounded-none border border-border bg-card p-8 shadow-none relative z-10"
      >
        {/* Brand Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-none bg-primary/10 border border-primary/20 text-primary shadow-none">
              <Rocket className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tighter uppercase">
              <span className="text-primary">WAV</span><span className="text-foreground">-CRM</span>
            </span>
          </Link>
          <h2 className="mt-4 text-2xl font-extrabold text-foreground uppercase tracking-tighter">Create your CRM Workspace</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Already have a workspace?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </p>
        </div>

        {/* Validation Errors */}
        {error && (
          <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs font-semibold text-red-500 text-left">
            {error}
          </div>
        )}

        {/* Sign Up Form */}
        <form className="space-y-3.5 text-left" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-muted-foreground">Full Name</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                placeholder="John Doe"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="company" className="text-xs font-semibold text-muted-foreground">Company Name</label>
              <input
                type="text"
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                placeholder="Stark Inc."
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-muted-foreground">Work Email</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
              placeholder="name@company.com"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="plan" className="text-xs font-semibold text-muted-foreground">Select Trial Plan</label>
            <select
              id="plan"
              value={formData.plan}
              onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
              className="rounded-none border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground font-semibold"
            >
              <option value="starter">Starter Plan ($19/mo)</option>
              <option value="professional">Professional Plan ($49/mo)</option>
              <option value="enterprise">Enterprise Plan ($99/mo)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 relative">
            <label htmlFor="password" className="text-xs font-semibold text-muted-foreground">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full rounded-none border border-border bg-background pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-muted hover:text-foreground cursor-pointer"
                aria-label="Toggle Password Visibility"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <span className="text-[9px] text-muted-foreground">Must be at least 6 characters.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-none bg-primary hover:bg-primary-hover px-5 text-sm font-bold text-slate-950 shadow-none transition-colors cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Creating Account...
              </>
            ) : (
              "Get Started (14 Days Free)"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4 flex items-center justify-center">
          <div className="absolute w-full border-t border-border" />
          <span className="relative bg-card px-3 text-[10px] uppercase text-muted font-bold tracking-wider">
            Or sign up with
          </span>
        </div>

        {/* Social Authentication */}
        <div className="grid grid-cols-2 gap-3">
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-none border border-border bg-background hover:bg-border/20 text-xs font-semibold text-foreground cursor-pointer transition-colors">
            <GoogleIcon className="h-4 w-4 text-red-500" /> Google
          </button>
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-none border border-border bg-background hover:bg-border/20 text-xs font-semibold text-foreground cursor-pointer transition-colors">
            <GithubIcon className="h-4 w-4" /> GitHub
          </button>
        </div>
      </motion.div>
    </div>
  );
}
