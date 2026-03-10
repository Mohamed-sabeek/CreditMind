import Sidebar from "@/components/Sidebar";
import { companies } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  User,
  TrendingUp,
  Landmark,
  Globe,
} from "lucide-react";
import Link from "next/link";

// ─── Helpers ────────────────────────────────────────────────────────────────

function getRiskColor(score: number) {
  if (score >= 75) return "text-green-400";
  if (score >= 60) return "text-yellow-400";
  return "text-red-400";
}

function getRiskLabel(score: number) {
  if (score >= 75) return "Low Risk";
  if (score >= 60) return "Medium Risk";
  return "High Risk";
}

function getStatusIcon(status: string) {
  if (status === "Approved")
    return <CheckCircle2 className="w-5 h-5 text-green-400" />;
  if (status === "Rejected")
    return <XCircle className="w-5 h-5 text-red-400" />;
  return <Clock className="w-5 h-5 text-yellow-400" />;
}

function getStatusBg(status: string) {
  if (status === "Approved") return "bg-green-400/10 text-green-400 border-green-400/20";
  if (status === "Rejected") return "bg-red-400/10 text-red-400 border-red-400/20";
  return "bg-yellow-400/10 text-yellow-400 border-yellow-400/20";
}

// ─── Page ────────────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return companies.map((c) => ({ id: String(c.id) }));
}

export default function CAMReportPage({
  params,
}: {
  params: { id: string };
}) {
  const company = companies.find((c) => c.id === Number(params.id));
  if (!company) notFound();

  const riskColor = getRiskColor(company.riskScore);
  const riskLabel = getRiskLabel(company.riskScore);

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Reports" />

      <main className="flex-1 ml-64 p-8">
        {/* ── Header ── */}
        <header className="flex justify-between items-start mb-10">
          <div className="flex items-start gap-4">
            <Link
              href="/dashboard"
              className="mt-1 p-2 bg-white/5 rounded-xl text-text-main/40 hover:text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold text-white">
                  {company.companyName}
                </h1>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${getStatusBg(
                    company.status
                  )}`}
                >
                  {company.status}
                </span>
              </div>
              <p className="text-text-main/50 text-sm">
                Credit Appraisal Memo · {company.sector} · Application #{company.id}
              </p>
            </div>
          </div>

          <button className="bg-primary-accent text-primary-bg px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-secondary-accent transition-all cyan-glow text-sm">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* ── Main Report ── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Recommendation Banner */}
            <div className="glass-card p-8 rounded-3xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/60 to-transparent" />
              <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
                <div>
                  <p className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest mb-2">
                    Final Recommendation
                  </p>
                  <div className="flex items-center gap-3 mb-4">
                    {getStatusIcon(company.status)}
                    <h2 className="text-2xl font-bold text-white">
                      {company.recommendation === "Approved"
                        ? "Loan Recommended for Approval"
                        : company.recommendation === "Rejected"
                        ? "Loan Application Rejected"
                        : "Application Under Review"}
                    </h2>
                  </div>
                  <p className="text-text-main/60 text-sm max-w-lg leading-relaxed">
                    {company.decisionReason}
                  </p>
                </div>

                {company.status === "Approved" && (
                  <div className="shrink-0 text-right glass-card p-5 rounded-2xl border border-primary-accent/20 bg-primary-accent/5">
                    <p className="text-[10px] uppercase text-text-main/30 tracking-widest mb-1">
                      Approved Amount
                    </p>
                    <p className="text-2xl font-bold text-primary-accent">
                      {company.approvedAmount}
                    </p>
                    <p className="text-xs text-text-main/40 mt-1">
                      Interest Rate: {company.interestRate}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Financials */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FinanceCard label="Annual Revenue" value={company.revenue} color="text-green-400" />
              <FinanceCard label="Total Debt" value={company.debt} color="text-red-400" />
              <FinanceCard label="Cash Flow" value={company.cashFlow} color={company.cashFlow === "Stable" || company.cashFlow === "Positive" ? "text-green-400" : company.cashFlow === "Moderate" ? "text-yellow-400" : "text-red-400"} />
            </div>

            {/* CAM Sections */}
            <CamSection icon={<User className="w-5 h-5" />} title="Character — Promoter Background">
              {company.promoter}. Background checks reveal no prior defaults or regulatory violations.
            </CamSection>

            <CamSection icon={<TrendingUp className="w-5 h-5" />} title="Capacity — Revenue & Repayment Ability">
              Annual revenue stands at <strong className="text-white">{company.revenue}</strong> with a {company.cashFlow.toLowerCase()} cash flow trajectory. Debt obligations total {company.debt}, indicating a debt-to-revenue ratio that is{" "}
              {company.riskScore >= 70 ? "within acceptable limits." : "a cause for monitoring."}
            </CamSection>

            <CamSection icon={<Landmark className="w-5 h-5" />} title="Capital — Financial Strength">
              The company demonstrates {company.riskScore >= 70 ? "strong" : "moderate"} capital adequacy. Outstanding debt of {company.debt} is{" "}
              {company.riskScore >= 70 ? "well-managed relative to equity." : "relatively high and requires covenants."}
            </CamSection>

            <CamSection icon={<Globe className="w-5 h-5" />} title="Conditions — Industry Outlook">
              Operating in the <strong className="text-white">{company.sector}</strong> sector, classified as{" "}
              <strong className="text-white">{company.industryRisk} Risk</strong>. Market dynamics and competitive positioning reviewed against peer benchmarks.
            </CamSection>
          </div>

          {/* ── Risk Sidebar ── */}
          <div className="space-y-5">
            {/* Risk Meter */}
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center">
              <p className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest mb-5">
                Credit Risk Score
              </p>
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke={company.riskScore >= 75 ? "#4ade80" : company.riskScore >= 60 ? "#facc15" : "#f87171"}
                    strokeWidth="8"
                    strokeDasharray={`${company.riskScore * 2.51} 251`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center rotate-90">
                  <span className={`text-4xl font-bold ${riskColor}`}>{company.riskScore}</span>
                  <span className="text-[9px] font-bold text-text-main/30 tracking-widest uppercase mt-0.5">/ 100</span>
                </div>
              </div>
              <div className={`inline-flex px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest ${
                company.riskScore >= 75 ? "bg-green-400/10 text-green-400 border-green-400/20" :
                company.riskScore >= 60 ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" :
                "bg-red-400/10 text-red-400 border-red-400/20"
              }`}>
                {riskLabel}
              </div>
            </div>

            {/* Risk Indicators */}
            <div className="glass-card p-6 rounded-2xl border border-white/5">
              <h3 className="text-sm font-bold text-white mb-4">Risk Indicators</h3>
              <div className="space-y-4">
                <RiskIndicator label="Industry Risk" value={company.industryRisk}
                  color={company.industryRisk === "Low" ? "text-green-400" : company.industryRisk === "Medium" ? "text-yellow-400" : "text-red-400"} />
                <RiskIndicator label="Cash Flow" value={company.cashFlow}
                  color={company.cashFlow === "Positive" || company.cashFlow === "Stable" ? "text-green-400" : company.cashFlow === "Moderate" ? "text-yellow-400" : "text-red-400"} />
                <RiskIndicator label="Litigation Risk" value="None Detected" color="text-green-400" />
                <RiskIndicator label="GST Compliance" value="Verified" color="text-green-400" />
              </div>
            </div>

            {/* Requested vs Proposed */}
            <div className="glass-card p-6 rounded-2xl border border-white/5">
              <h3 className="text-sm font-bold text-white mb-4">Loan Details</h3>
              <div className="space-y-3">
                <DetailRow label="Requested" value={company.loanAmount} />
                <DetailRow label="Proposed" value={company.approvedAmount} />
                <DetailRow label="Interest" value={company.interestRate} />
                <DetailRow label="Sector" value={company.sector} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CamSection({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="glass-card p-7 rounded-2xl border border-white/5">
      <h3 className="text-base font-bold text-white mb-3 flex items-center gap-3">
        <span className="p-2 bg-primary-accent/10 text-primary-accent rounded-lg">{icon}</span>
        {title}
      </h3>
      <p className="text-sm text-text-main/60 leading-relaxed">{children}</p>
    </div>
  );
}

function FinanceCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass-card p-5 rounded-2xl border border-white/5 text-center">
      <p className="text-[10px] uppercase font-bold text-text-main/30 tracking-widest mb-2">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function RiskIndicator({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-text-main/50">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0">
      <span className="text-text-main/40 text-xs">{label}</span>
      <span className="font-semibold text-white text-xs">{value}</span>
    </div>
  );
}
