"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { companies as staticCompanies } from "@/lib/data";
import { getLocalApplications } from "@/lib/appStore";
import Link from "next/link";
import { CheckCircle2, XCircle, Clock, FileText } from "lucide-react";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function riskStyle(score: number) {
  if (score >= 75) return { bar: "bg-green-400", text: "text-green-400", ring: "ring-green-400/20" };
  if (score >= 60) return { bar: "bg-yellow-400", text: "text-yellow-400", ring: "ring-yellow-400/20" };
  return { bar: "bg-red-400", text: "text-red-400", ring: "ring-red-400/20" };
}

function statusStyle(status: string) {
  if (status === "Approved") return { badge: "bg-green-400/10 text-green-400 border-green-400/20 whitespace-nowrap", icon: <CheckCircle2 className="w-3.5 h-3.5" /> };
  if (status === "Rejected") return { badge: "bg-red-400/10 text-red-400 border-red-400/20 whitespace-nowrap", icon: <XCircle className="w-3.5 h-3.5" /> };
  return { badge: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20 whitespace-nowrap", icon: <Clock className="w-3.5 h-3.5" /> };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const [companies, setCompanies] = useState(staticCompanies);

  useEffect(() => {
    const local = getLocalApplications();
    if (local.length > 0) {
      setCompanies([...staticCompanies, ...local]);
    }
  }, []);

  const approved = companies.filter((c) => c.status === "Approved").length;
  const pending = companies.filter((c) => c.status === "Pending Review" || c.status === "Pending").length;
  const rejected = companies.filter((c) => c.status === "Rejected").length;

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Reports" />

      <main className="flex-1 ml-64 p-8">
        {/* ── Header ── */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Credit Appraisal Memos</h1>
          <p className="text-text-main/60 text-sm">
            Select a company to view its full AI-generated Credit Appraisal Memo and make a final decision.
          </p>
        </header>

        {/* ── Summary Chips ── */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="glass-card px-5 py-3 rounded-xl border border-white/5 flex items-center gap-3">
            <span className="text-xs font-bold text-text-main/40 uppercase tracking-widest">Total</span>
            <span className="text-lg font-bold text-white">{companies.length}</span>
          </div>
          <div className="glass-card px-5 py-3 rounded-xl border border-green-400/20 bg-green-400/5 flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-sm font-bold text-green-400">{approved} Approved</span>
          </div>
          <div className="glass-card px-5 py-3 rounded-xl border border-yellow-400/20 bg-yellow-400/5 flex items-center gap-3">
            <Clock className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-bold text-yellow-400">{pending} Pending Review</span>
          </div>
          <div className="glass-card px-5 py-3 rounded-xl border border-red-400/20 bg-red-400/5 flex items-center gap-3">
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="text-sm font-bold text-red-400">{rejected} Rejected</span>
          </div>
        </div>

        {/* ── Report Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {companies.map((c) => {
            const risk = riskStyle(c.riskScore);
            const status = statusStyle(c.status);
            return (
              <div
                key={c.id}
                className="glass-card rounded-2xl border border-white/5 hover:border-primary-accent/30 transition-all group overflow-hidden"
              >
                {/* Card top accent bar */}
                <div className={`h-1 w-full ${risk.bar} opacity-60`} />

                <div className="p-6">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-primary-accent shrink-0">
                        {c.companyName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">{c.companyName}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-[10px] text-text-main/40">{c.sector}</p>
                          <span className="text-[10px] text-text-main/20">•</span>
                          <p className="text-[10px] text-text-main/40">
                            {new Date(c.submittedAt).toLocaleDateString()} {new Date(c.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </div>
                    <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border shrink-0 ${status.badge}`}>
                      {status.icon} {c.status}
                    </span>
                  </div>

                  {/* AI Recommendation Slot */}
                  {c.aiRecommendation && (
                    <div className="mb-4 flex items-center justify-between bg-primary-accent/5 border border-primary-accent/10 rounded-xl px-3 py-2">
                       <span className="text-[10px] font-bold text-primary-accent uppercase tracking-widest">AI Rec:</span>
                       <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                         c.aiRecommendation === 'APPROVE' ? 'bg-green-400 text-black' : 
                         c.aiRecommendation === 'REJECT' ? 'bg-red-400 text-white' : 
                         'bg-yellow-400 text-black'
                       }`}>
                         {c.aiRecommendation}
                       </span>
                    </div>
                  )}

                  {/* Risk Score bar */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest">Risk Score</span>
                      <span className={`text-xs font-bold ${risk.text}`}>{c.riskScore}/100</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${risk.bar}`} style={{ width: `${c.riskScore}%` }} />
                    </div>
                  </div>

                  {/* Key financials */}
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <p className="text-[9px] uppercase font-bold text-text-main/30 tracking-widest mb-1">Revenue</p>
                      <p className="text-xs font-bold text-white truncate">{c.revenue}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <p className="text-[9px] uppercase font-bold text-text-main/30 tracking-widest mb-1">Loan Ask</p>
                      <p className="text-xs font-bold text-white truncate">{c.loanAmount}</p>
                    </div>
                  </div>

                  {/* Decision snippet / Reason */}
                  <p className="text-xs text-text-main/40 leading-relaxed line-clamp-2 mb-5 italic">
                    {(c.status === 'Pending Review' || c.status === 'Pending') ? "Awaiting human review..." : c.decisionReason}
                  </p>

                  {/* CTA */}
                  <Link
                    href={`/reports/${c.id}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary-accent/10 text-primary-accent font-bold text-xs hover:bg-primary-accent hover:text-primary-bg transition-all border border-primary-accent/20 hover:border-primary-accent group-hover:shadow-[0_0_15px_rgba(102,252,241,0.15)]"
                  >
                    <FileText className="w-4 h-4" /> View Full CAM Report
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
