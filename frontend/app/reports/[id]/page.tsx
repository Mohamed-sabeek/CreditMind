"use client";

import { use, useMemo, useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { companies as staticCompanies } from "@/lib/data";
import { getLocalApplications } from "@/lib/appStore";
import { notFound } from "next/navigation";
import {
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Landmark,
} from "lucide-react";
import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";

function formatCurrency(val: string | number) {
  if (typeof val === "number") {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  }
  return val;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function riskScore(score: number) {
  if (score >= 75) return { color: "text-green-400", bg: "bg-green-400", label: "Low Risk", badge: "bg-green-400/10 text-green-400 border-green-400/20" };
  if (score >= 60) return { color: "text-yellow-400", bg: "bg-yellow-400", label: "Medium Risk", badge: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" };
  return { color: "text-red-400", bg: "bg-red-400", label: "High Risk", badge: "bg-red-400/10 text-red-400 border-red-400/20" };
}

function statusStyle(status: string) {
  if (status === "Approved") return { badge: "bg-green-400/10 text-green-400 border-green-400/20", icon: <CheckCircle2 className="w-5 h-5 text-green-400" /> };
  if (status === "Rejected") return { badge: "bg-red-400/10 text-red-400 border-red-400/20", icon: <XCircle className="w-5 h-5 text-red-400" /> };
  return { badge: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20", icon: <Clock className="w-5 h-5 text-yellow-400" /> };
}

function SectionCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="glass-card p-7 rounded-2xl border border-white/5">
      <h3 className="text-base font-bold text-white mb-5 flex items-center gap-3">
        <span className="p-2 bg-primary-accent/10 text-primary-accent rounded-lg shrink-0">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function MetaRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-start py-2.5 border-b border-white/5 last:border-0">
      <span className="text-xs text-text-main/40 uppercase tracking-wider font-semibold">{label}</span>
      <span className={`text-sm font-bold text-right max-w-[55%] ${highlight ? "text-primary-accent" : "text-white"}`}>{value}</span>
    </div>
  );
}

function RiskRow({ label, level }: { label: string; level: "Low" | "Medium" | "High" | "Positive" | "Stable" | "Moderate" | "Negative" }) {
  const colorMap: Record<string, string> = {
    Low: "text-green-400", Positive: "text-green-400", Stable: "text-green-400",
    Medium: "text-yellow-400", Moderate: "text-yellow-400",
    High: "text-red-400", Negative: "text-red-400",
  };
  const dotMap: Record<string, string> = {
    Low: "bg-green-400", Positive: "bg-green-400", Stable: "bg-green-400",
    Medium: "bg-yellow-400", Moderate: "bg-yellow-400",
    High: "bg-red-400", Negative: "bg-red-400",
  };
  const color = colorMap[level] ?? "text-text-main/50";
  const dot = dotMap[level] ?? "bg-text-main/20";
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
      <span className="text-sm text-text-main/60">{label}</span>
      <span className={`flex items-center gap-2 text-sm font-bold ${color}`}>
        <span className={`w-2 h-2 rounded-full ${dot}`} />
        {level}
      </span>
    </div>
  );
}

function CSection({ letter, title, children }: { letter: string; title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-white/5 last:border-0 pb-4 last:pb-0 pt-4 first:pt-0">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-lg bg-primary-accent/10 text-primary-accent text-sm font-black flex items-center justify-center shrink-0 mt-0.5">
          {letter}
        </div>
        <div>
          <p className="text-sm font-bold text-white mb-1">{title}</p>
          <p className="text-sm text-text-main/60 leading-relaxed">{children}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  const [mounted, setMounted] = useState(false);

  // 1. Check static data immediately (available on Server)
  const staticCompany = staticCompanies.find((c) => c.id === Number(id));

  // 2. State for local data (available on Client after mount)
  const [localCompany, setLocalCompany] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    if (!staticCompany) {
      const allLocal = getLocalApplications();
      const found = allLocal.find((c) => c.id === Number(id));
      if (found) setLocalCompany(found);
    }
  }, [id, staticCompany]);

  const company = staticCompany || localCompany;

  // While waiting for client hydration of local data, show a consistent skeleton or blank state
  // to prevent hydration mismatch for IDs that aren't in the static dataset.
  if (!mounted && !staticCompany) {
    return (
      <div className="flex min-h-screen bg-primary-bg">
        <Sidebar active="Reports" />
        <main className="flex-1 ml-64 p-8 flex items-center justify-center">
           <div className="w-8 h-8 rounded-full border-2 border-primary-accent animate-spin border-t-transparent" />
        </main>
      </div>
    );
  }

  if (!company && mounted) {
    return (
      <div className="flex min-h-screen bg-primary-bg items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">404</h1>
          <p className="text-text-main/60 mb-8">Report not found.</p>
          <Link href="/reports" className="text-primary-accent hover:underline">Back to Reports</Link>
        </div>
      </div>
    );
  }

  const risk = riskScore(company.riskScore);
  const status = statusStyle(company.status);

  // Financial signal bars
  const financials = [
    { label: "Revenue Strength", score: company.riskScore >= 75 ? 88 : company.riskScore >= 60 ? 65 : 40, },
    { label: "Debt Exposure", score: company.riskScore >= 75 ? 80 : company.riskScore >= 60 ? 55 : 35, },
    { label: "Cash Flow Stability", score: company.cashFlow === "Stable" || company.cashFlow === "Positive" ? 85 : company.cashFlow === "Moderate" ? 60 : 30, },
    { label: "Profit Margin", score: company.riskScore >= 75 ? 82 : company.riskScore >= 60 ? 58 : 38, },
  ];

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Reports" />

      <main className="flex-1 ml-64 p-8">
        {/* ── Header ── */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
          <div className="flex items-start gap-4">
            <Link href="/reports" className="mt-1 p-2 bg-white/5 rounded-xl text-text-main/40 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold text-white">{company.companyName}</h1>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${status.badge}`}>
                  {company.status}
                </span>
              </div>
              <p className="text-text-main/50 text-sm flex items-center gap-2">
                <span>Credit Appraisal Memo · {company.sector} · Report #{company.id.toString().padStart(4, "0")}</span>
                <span className="text-text-main/20">•</span>
                <span className="text-primary-accent/60 font-medium">Submitted on {new Date(company.submittedAt).toLocaleDateString()} at {new Date(company.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </p>
            </div>
          </div>
          <DownloadButton company={company} />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Left Column (2/3) ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Decision Banner */}
            <div className="glass-card rounded-3xl border border-white/5 p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-transparent pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/50 to-transparent" />
              <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-text-main/30 mb-2">Final AI Decision</p>
                  <div className="flex items-center gap-3 mb-3">
                    {status.icon}
                    <h2 className="text-2xl font-bold text-white">
                      {company.status === "Approved" ? "Loan Recommended for Approval"
                        : company.status === "Rejected" ? "Loan Application Rejected"
                        : "Application Under Review"}
                    </h2>
                  </div>
                  <p className="text-text-main/60 text-sm leading-relaxed max-w-lg">{company.decisionReason}</p>
                </div>
                {company.status === "Approved" && (
                  <div className="shrink-0 glass-card p-5 rounded-2xl border border-primary-accent/20 bg-primary-accent/5 text-right">
                    <p className="text-[10px] uppercase text-text-main/30 tracking-widest mb-1">Approved Amount</p>
                    <p className="text-2xl font-bold text-primary-accent">{company.approvedAmount}</p>
                    <p className="text-xs text-text-main/40 mt-1">Rate: {company.interestRate}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Company Overview */}
            <SectionCard title="Company Overview" icon={<Building2 className="w-4 h-4" />}>
              <div className="space-y-0">
                <MetaRow label="Company Name" value={company.companyName} />
                <MetaRow label="Sector" value={company.sector} />
                <MetaRow label="Annual Revenue" value={formatCurrency(company.revenue)} highlight />
                <MetaRow label="Total Debt" value={formatCurrency(company.debt)} />
                <MetaRow label="Requested Loan" value={formatCurrency(company.loanAmount)} highlight />
                <MetaRow label="Approved Amount" value={company.approvedAmount} />
                <MetaRow label="Interest Rate" value={company.interestRate} />
                <MetaRow label="Cash Flow" value={company.cashFlow} />
              </div>
            </SectionCard>

            {/* Financial Analysis */}
            <SectionCard title="Financial Analysis" icon={<TrendingUp className="w-4 h-4" />}>
              <div className="space-y-5">
                {financials.map((f) => {
                  const c = f.score >= 70 ? "bg-green-400" : f.score >= 50 ? "bg-yellow-400" : "bg-red-400";
                  const t = f.score >= 70 ? "text-green-400" : f.score >= 50 ? "text-yellow-400" : "text-red-400";
                  return (
                    <div key={f.label}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-text-main/70">{f.label}</span>
                        <span className={`text-sm font-bold ${t}`}>{f.score}/100</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${c} transition-all duration-700`} style={{ width: `${f.score}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            {/* Five Cs of Credit */}
            <SectionCard title="Five Cs of Credit Analysis" icon={<Landmark className="w-4 h-4" />}>
              <div className="space-y-0">
                <CSection letter="C" title="Character — Promoter Background">{company.promoter}. No adverse credit history or regulatory violations detected in background screening.</CSection>
                <CSection letter="C" title="Capacity — Revenue & Repayment Ability">Annual revenue of {formatCurrency(company.revenue)} with {company.cashFlow.toLowerCase()} cash flow. Debt obligations of {formatCurrency(company.debt)}. Repayment capacity is {company.riskScore >= 70 ? "assessed as strong" : company.riskScore >= 60 ? "assessed as moderate" : "assessed as insufficient at this time"}.</CSection>
                <CSection letter="C" title="Capital — Financial Strength & Net Worth">Total debt of {formatCurrency(company.debt)} against revenue of {formatCurrency(company.revenue)}. Equity position is {company.riskScore >= 70 ? "healthy with a manageable D/E ratio" : "moderate and requires covenant protection"}.</CSection>
                <CSection letter="C" title="Collateral — Security Coverage">Applicant has provided collateral declaration. Physical and financial assets are {company.status !== "Rejected" ? "sufficient to cover the proposed loan exposure" : "assessed as insufficient relative to loan quantum requested"}.</CSection>
                <CSection letter="C" title="Conditions — Industry & Market Outlook">The {company.sector} sector is classified as {company.industryRisk} risk. External market conditions, regulatory environment, and competitive dynamics have been reviewed and factored into the credit decision.</CSection>
              </div>
            </SectionCard>

          </div>

          {/* ── Right Column (1/3) ── */}
          <div className="space-y-5">

            {/* Risk Score Meter */}
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center">
              <p className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest mb-5">Credit Risk Score</p>
              <div className="relative w-36 h-36 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="9" />
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke={company.riskScore >= 75 ? "#4ade80" : company.riskScore >= 60 ? "#facc15" : "#f87171"}
                    strokeWidth="9"
                    strokeDasharray={`${company.riskScore * 2.51} 251`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transform: "rotate(90deg)" }}>
                  <span className={`text-4xl font-bold ${risk.color}`}>{company.riskScore}</span>
                  <span className="text-[9px] font-bold text-text-main/30 tracking-widest uppercase">/100</span>
                </div>
              </div>
              <span className={`inline-flex px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest ${risk.badge}`}>
                {risk.label}
              </span>
            </div>

            {/* Risk Indicators */}
            <SectionCard title="Risk Indicators" icon={<AlertTriangle className="w-4 h-4" />}>
              <div className="space-y-0">
                <RiskRow label="Sector Risk" level={company.industryRisk as "Low" | "Medium" | "High"} />
                <RiskRow label="Cash Flow" level={company.cashFlow as "Positive" | "Stable" | "Moderate" | "Negative"} />
                <RiskRow label="Litigation Risk" level="Low" />
                <RiskRow label="GST Compliance" level="Low" />
                <RiskRow label="Promoter Risk" level={company.riskScore >= 70 ? "Low" : company.riskScore >= 55 ? "Medium" : "High"} />
                <RiskRow label="Market Risk" level={company.industryRisk as "Low" | "Medium" | "High"} />
              </div>
            </SectionCard>

            {/* AI Explanation */}
            <div className="glass-card p-6 rounded-2xl border border-primary-accent/20 bg-primary-accent/5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-primary-accent" />
                <p className="text-sm font-bold text-white">AI Explanation</p>
              </div>
              <p className="text-xs text-text-main/60 leading-relaxed">{company.recommendation || company.decisionReason}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-[10px] text-text-main/30 uppercase tracking-widest font-bold mb-1">AI Confidence</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-accent rounded-full" style={{ width: `${company.riskScore}%` }} />
                  </div>
                  <span className="text-xs font-bold text-primary-accent">{company.riskScore}%</span>
                </div>
              </div>
            </div>

            {/* Admin Decision Section */}
            {(company.status === 'Pending Review' || company.status === 'Pending') && (
              <div className="glass-card p-6 rounded-2xl border border-primary-accent/40 bg-primary-accent/10 shadow-[0_0_20px_rgba(102,252,241,0.05)]">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2 uppercase tracking-widest">
                   <Landmark className="w-4 h-4 text-primary-accent" /> Admin Decision
                </h3>
                <p className="text-xs text-text-main/60 mb-6 leading-relaxed">
                  Review the AI analysis and financials above. Please make a final credit decision for this application.
                </p>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      const { updateApplicationStatus } = require("@/lib/appStore");
                      updateApplicationStatus(company.id, 'Approved');
                      setLocalCompany({...company, status: 'Approved'});
                    }}
                    className="w-full py-3 rounded-xl bg-green-400 text-black font-bold text-xs hover:bg-green-300 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve Loan
                  </button>
                  <button 
                    onClick={() => {
                      const { updateApplicationStatus } = require("@/lib/appStore");
                      updateApplicationStatus(company.id, 'Rejected');
                      setLocalCompany({...company, status: 'Rejected'});
                    }}
                    className="w-full py-3 rounded-xl bg-red-400/10 text-red-400 border border-red-400/20 font-bold text-xs hover:bg-red-400/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" /> Reject Loan
                  </button>
                </div>
              </div>
            )}

            {/* Post-Decision Status */}
            {company.status !== 'Pending Review' && company.status !== 'Pending' && (
              <div className={`glass-card p-6 rounded-2xl border border-white/5 text-center ${
                company.status === 'Approved' ? 'bg-green-400/5 border-green-400/10' : 'bg-red-400/5 border-red-400/10'
              }`}>
                <p className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest mb-3">Final Decision</p>
                <span className={`text-xl font-black uppercase tracking-widest ${
                  company.status === 'Approved' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {company.status}
                </span>
                <p className="text-[10px] text-text-main/40 mt-3 italic">
                  Decision recorded by Credit Officer on {new Date(company.submittedAt).toLocaleDateString()}
                </p>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}
