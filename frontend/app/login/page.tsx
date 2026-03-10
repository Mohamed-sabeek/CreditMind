"use client";

import { useState } from "react";
import { Shield, Lock, Mail, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// ── Demo credentials ──────────────────────────────────────────────────────────
const DEMO_EMAIL = "admin@creditmind.ai";
const DEMO_PASSWORD = "Admin@123";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a short network delay for realism
    await new Promise((r) => setTimeout(r, 800));

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-primary-bg">
      {/* ── Left side – Branding ── */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 bg-secondary-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/10 to-transparent pointer-events-none" />
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-10">
          <div className="w-10 h-10 bg-primary-accent rounded-xl flex items-center justify-center">
            <span className="text-primary-bg font-bold text-xl">C</span>
          </div>
          <span className="text-2xl font-bold text-white">CreditMind AI</span>
        </Link>

        {/* Pitch */}
        <div className="z-10">
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Securing the future <br />of corporate lending.
          </h2>
          <p className="text-text-main/60 text-lg max-w-md">
            Join 500+ banks worldwide using CreditMind AI for smarter, faster
            credit decisions backed by real-time AI analysis.
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex gap-4 z-10 flex-wrap">
          <div className="glass-card px-4 py-3 rounded-xl flex items-center gap-2">
            <Shield className="text-primary-accent w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Enterprise Grade Security
            </span>
          </div>
          <div className="glass-card px-4 py-3 rounded-xl flex items-center gap-2">
            <Lock className="text-primary-accent w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              GDPR Compliant
            </span>
          </div>
        </div>
      </div>

      {/* ── Right side – Form ── */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 md:p-12 relative">
        <Link
          href="/"
          className="absolute top-8 left-8 p-2 bg-white/5 rounded-xl text-text-main/40 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-bg font-bold">C</span>
            </div>
            <span className="text-xl font-bold text-white">CreditMind AI</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-1">Admin Login</h1>
          <p className="text-text-main/60 mb-8">
            Access the CreditMind AI risk analysis dashboard.
          </p>


          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-text-main/80 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder-text-main/30 focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent transition-all"
                  placeholder="admin@creditmind.ai"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-text-main/80 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder-text-main/30 focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Remember me + forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded accent-primary-accent"
                />
                <span className="text-xs text-text-main/60">Remember me</span>
              </label>
              <Link href="#" className="text-xs text-primary-accent hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-accent text-primary-bg font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary-accent transition-all cyan-glow-hover disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-primary-bg border-t-transparent rounded-full animate-spin" />
                  Authenticating…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
