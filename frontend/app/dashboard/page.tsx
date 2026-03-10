"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  PlusCircle,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Search,
  BarChart2,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { companies as staticCompanies } from "@/lib/data";
import { getLocalApplications } from "@/lib/appStore";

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

// ─── Helpers ────────────────────────────────────────────────────────────────

function getRiskColor(score: number) {
  if (score >= 75) return { bar: "bg-green-400", text: "text-green-400" };
  if (score >= 60) return { bar: "bg-yellow-400", text: "text-yellow-400" };
  return { bar: "bg-red-400", text: "text-red-400" };
}

function getStatusStyle(status: string) {
  if (status === "Approved")
    return "bg-green-400/10 text-green-400 border border-green-400/20";
  if (status === "Rejected")
    return "bg-red-400/10 text-red-400 border border-red-400/20";
  return "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 whitespace-nowrap";
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [companies, setCompanies] = useState(staticCompanies);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const local = getLocalApplications();
    if (local.length > 0) {
      setCompanies([...staticCompanies, ...local]);
    }
  }, []);

  // ── Dynamic Statistics ──────────────────────────────────────────────────
  const totalApplications = companies.length;
  const approvedLoans = companies.filter((c) => c.status === "Approved").length;
  const rejectedLoans = companies.filter((c) => c.status === "Rejected").length;
  const avgRiskScore = companies.length > 0 
    ? Math.round(companies.reduce((sum, c) => sum + c.riskScore, 0) / companies.length)
    : 0;

  const stats = [
    {
      label: "Total Applications",
      value: String(totalApplications),
      change: "+2 this week",
      positive: true,
      icon: <FileText className="w-5 h-5" />,
    },
    {
      label: "Approved Loans",
      value: String(approvedLoans),
      change: totalApplications > 0 ? `${Math.round((approvedLoans / totalApplications) * 100)}% approval rate` : "0% approval rate",
      positive: true,
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
    {
      label: "Rejected Loans",
      value: String(rejectedLoans),
      change: totalApplications > 0 ? `${Math.round((rejectedLoans / totalApplications) * 100)}% rejection rate` : "0% rejection rate",
      positive: false,
      icon: <XCircle className="w-5 h-5" />,
    },
    {
      label: "Avg Risk Score",
      value: `${avgRiskScore}/100`,
      change: "+4 from last month",
      positive: true,
      icon: <BarChart2 className="w-5 h-5" />,
    },
  ];

  // ── Filtered / Memoised List ────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return companies;

    return companies
      .filter(
        (c) =>
          c.companyName.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const score = (c: typeof a) => {
          if (c.companyName.toLowerCase().startsWith(q)) return 0;
          if (c.sector.toLowerCase().startsWith(q)) return 0;
          return 1;
        };
        return score(a) - score(b);
      });
  }, [searchQuery, companies]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen bg-primary-bg">
        <Sidebar active="Dashboard" />
        <main className="flex-1 ml-64 p-8 bg-primary-bg" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Dashboard" />

      <main className="flex-1 ml-64 p-8">
        {/* ── Header ── */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Good Morning, Sabee 👋
            </h1>
            <p className="text-text-main/60">
              Your credit queue has&nbsp;
              <span className="text-primary-accent font-semibold">
                {companies.filter((c) => c.status === "Pending Review" || c.status === "Pending").length} pending review
              </span>
              &nbsp;applications.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-main/30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search company or sector…"
                className="bg-secondary-bg border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-text-main/30 focus:outline-none focus:border-primary-accent/60 w-72 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-main/20 hover:text-white text-xs transition-colors"
                >
                  ✕
                </button>
              )}
            </div>

            <Link
              href="/new-application"
              className="bg-primary-accent text-primary-bg px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-secondary-accent transition-all cyan-glow whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" /> New Application
            </Link>
          </div>
        </header>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary-accent/20 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary-accent">
                  {stat.icon}
                </div>
                <div
                  className={`flex items-center text-xs font-semibold ${
                    stat.positive ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight className="w-3 h-3 mr-0.5" />
                  ) : null}
                  {stat.change}
                </div>
              </div>
              <p className="text-text-main/40 text-[10px] font-bold uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                {stat.value}
              </h3>
            </div>
          ))}
        </div>

        {/* ── Applications Table (latest 5) ── */}
        <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex justify-between items-center">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Recent Applications
              <span className="text-[10px] font-bold bg-primary-accent/10 text-primary-accent px-2 py-0.5 rounded-full">
                {Math.min(filtered.length, 5)} of {filtered.length}
              </span>
            </h2>
            <Link
              href="/applications"
              className="text-xs font-bold text-primary-accent hover:underline uppercase tracking-wider flex items-center gap-1"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-text-main/20">
                <Search className="w-12 h-12 mb-4" />
                <p className="text-sm font-semibold">No companies found</p>
                <p className="text-xs mt-1">Try a different search term</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.01]">
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest">
                      Company
                    </th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-40">
                      Loan Amount
                    </th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-40">
                      Risk Score
                    </th>
                    <th className="px-6 py-4 text-center text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-36">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-32">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(0, 5).map((company, i) => {
                    const risk = getRiskColor(company.riskScore);
                    return (
                      <tr
                        key={company.id}
                        className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                      >
                        {/* Company */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-primary-accent shrink-0">
                              {company.companyName.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white leading-tight">{company.companyName}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <p className="text-[10px] text-text-main/40 uppercase tracking-tighter">{company.sector}</p>
                                <span className="text-[10px] text-text-main/20">•</span>
                                <p className="text-[10px] text-text-main/40">
                                  {new Date(company.submittedAt).toLocaleDateString()}
                                </p>
                              </div>
                              <p className="text-[10px] text-text-main/30 mt-0.5">
                                ID #{company.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Loan Amount */}
                        <td className="px-6 py-4 text-sm font-semibold text-white align-middle">
                          {formatCurrency(company.loanAmount)}
                        </td>

                        {/* Risk Score */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className={`text-sm font-bold w-6 ${risk.text}`}>
                              {company.riskScore}
                            </span>
                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${risk.bar} transition-all duration-700`}
                                style={{ width: `${company.riskScore}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4 align-middle">
                          <div className="flex justify-center">
                            <span
                              className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${getStatusStyle(
                                company.status
                              )}`}
                            >
                              {company.status}
                            </span>
                          </div>
                        </td>

                        {/* Action */}
                        <td className="px-6 py-4 text-right align-middle">
                          <Link
                            href={`/reports/${company.id}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary-accent hover:text-white bg-primary-accent/5 hover:bg-primary-accent/20 px-3 py-2 rounded-lg transition-all border border-primary-accent/10 whitespace-nowrap"
                          >
                            View CAM <span className="text-sm">→</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
