"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { Search, ChevronDown, Check } from "lucide-react";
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

// ─── Helpers ─────────────────────────────────────────────────────────────────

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

// ─── Custom Dropdown ──────────────────────────────────────────────────────────

interface DropdownOption { label: string; value: string }
interface DropdownProps {
  value: string;
  onChange: (v: string) => void;
  options: DropdownOption[];
  placeholder?: string;
}

function Dropdown({ value, onChange, options, placeholder }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-3 bg-secondary-bg border rounded-xl px-4 py-2.5 text-sm text-white min-w-[160px] transition-all ${
          open ? "border-primary-accent/60 ring-1 ring-primary-accent/30" : "border-white/5 hover:border-white/20"
        }`}
      >
        <span className="flex-1 text-left font-medium">
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-text-main/40 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 top-full mt-2 left-0 min-w-full glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/60">
          <ul className="py-1.5 max-h-64 overflow-y-auto">
            {options.map((opt) => (
              <li key={opt.value}>
                <button
                  type="button"
                  onClick={() => { onChange(opt.value); setOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                    opt.value === value
                      ? "text-primary-accent bg-primary-accent/10 font-semibold"
                      : "text-text-main/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {opt.label}
                  {opt.value === value && (
                    <Check className="w-3.5 h-3.5 text-primary-accent" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ApplicationsPage() {
  const [mounted, setMounted] = useState(false);
  const [companies, setCompanies] = useState(staticCompanies);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sectorFilter, setSectorFilter] = useState("All");

  useEffect(() => {
    setMounted(true);
    const local = getLocalApplications();
    if (local.length > 0) {
      setCompanies([...staticCompanies, ...local]);
    }
  }, []);
  const [sortBy, setSortBy] = useState("default");

  const sectorOptions: DropdownOption[] = useMemo(() => [
    { label: "All Sectors", value: "All" },
    ...Array.from(new Set(companies.map((c) => c.sector)))
      .sort()
      .map((s) => ({ label: s, value: s })),
  ], [companies]);

  const statusOptions: DropdownOption[] = [
    { label: "All Statuses", value: "All" },
    { label: "Approved", value: "Approved" },
    { label: "Pending Review", value: "Pending Review" },
    { label: "Rejected", value: "Rejected" },
  ];

  const sortOptions: DropdownOption[] = [
    { label: "Default Order", value: "default" },
    { label: "Risk Score ↓ High", value: "score-desc" },
    { label: "Risk Score ↑ Low", value: "score-asc" },
  ];

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    let result = companies.filter((c) => {
      const matchSearch =
        !q ||
        c.companyName.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q);
      const matchStatus = statusFilter === "All" || 
                          c.status === statusFilter || 
                          (statusFilter === "Pending Review" && c.status === "Pending");
      const matchSector = sectorFilter === "All" || c.sector === sectorFilter;
      return matchSearch && matchStatus && matchSector;
    });

    if (q) {
      result = result.sort((a, b) => {
        const score = (c: typeof a) =>
          c.companyName.toLowerCase().startsWith(q) ||
          c.sector.toLowerCase().startsWith(q)
            ? 0
            : 1;
        return score(a) - score(b);
      });
    }

    if (sortBy === "score-desc") {
      result = [...result].sort((a, b) => b.riskScore - a.riskScore);
    } else if (sortBy === "score-asc") {
      result = [...result].sort((a, b) => a.riskScore - b.riskScore);
    }

    return result;
  }, [searchQuery, companies, statusFilter, sectorFilter, sortBy]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen bg-primary-bg">
        <Sidebar active="Applications" />
        <main className="flex-1 ml-64 p-8 bg-primary-bg" />
      </div>
    );
  }


  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Applications" />

      <main className="flex-1 ml-64 p-8">
        {/* ── Header ── */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">All Applications</h1>
            <p className="text-text-main/60 text-sm">
              Complete list of corporate loan applications managed by CreditMind AI.
            </p>
          </div>
          <Link
            href="/new-application"
            className="bg-primary-accent text-primary-bg px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-secondary-accent transition-all cyan-glow whitespace-nowrap"
          >
            + New Application
          </Link>
        </header>

        {/* ── Filters Row ── */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-main/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or sector…"
              className="w-full bg-secondary-bg border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-text-main/30 focus:outline-none focus:border-primary-accent/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-main/20 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <Dropdown value={statusFilter} onChange={setStatusFilter} options={statusOptions} />
          <Dropdown value={sectorFilter} onChange={setSectorFilter} options={sectorOptions} />
          <Dropdown value={sortBy} onChange={setSortBy} options={sortOptions} />
        </div>

        {/* ── Result Count ── */}
        <p className="text-xs text-text-main/40 mb-4">
          Showing{" "}
          <span className="text-white font-semibold">{filtered.length}</span> of{" "}
          {companies.length} applications
        </p>

        {/* ── Table ── */}
        <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-text-main/20">
                <Search className="w-12 h-12 mb-4" />
                <p className="text-sm font-semibold">No applications found</p>
                <p className="text-xs mt-1">Try adjusting your filters or search</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.01]">
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-16">#</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest min-w-[200px]">Company</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-44">Submission Date</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-40">Sector</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-40">Loan Amount</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-40">Risk Score</th>
                    <th className="px-6 py-4 text-left text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-36 text-center">Status</th>
                    <th className="px-6 py-4 text-right text-[10px] font-bold text-text-main/30 uppercase tracking-widest w-32">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((company) => {
                    const risk = getRiskColor(company.riskScore);
                    return (
                      <tr
                        key={company.id}
                        className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-6 py-4 text-xs text-text-main/20 font-bold">{company.id}</td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-primary-accent shrink-0">
                              {company.companyName.charAt(0)}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white leading-tight">
                                {company.companyName}
                              </p>
                              <p className="text-[9px] text-text-main/30 mt-0.5">
                                ID #{company.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <p className="text-xs font-bold text-white leading-tight">
                            {new Date(company.submittedAt).toLocaleDateString()}
                          </p>
                          <p className="text-[10px] text-text-main/40 mt-0.5">
                            {new Date(company.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-text-main/60">{company.sector}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{formatCurrency(company.loanAmount)}</td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className={`text-sm font-bold w-6 ${risk.text}`}>{company.riskScore}</span>
                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${risk.bar}`} style={{ width: `${company.riskScore}%` }} />
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5 align-middle">
                          <div className="flex items-center justify-center">
                             <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${getStatusStyle(company.status)}`}>
                              {company.status}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-right align-middle">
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
