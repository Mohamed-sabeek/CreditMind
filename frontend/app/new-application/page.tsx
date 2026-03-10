"use client";

import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { Upload, FileText, Landmark, IndianRupee, Briefcase, Info, ArrowRight, ChevronDown, Check } from "lucide-react";
import Link from "next/link";

// ─── Sector options ───────────────────────────────────────────────────────────
const SECTORS = [
  "Agriculture",
  "Automobile",
  "Infrastructure",
  "Logistics",
  "Manufacturing",
  "Pharmaceutical",
  "Real Estate",
  "Renewables",
  "Retail",
  "Software",
];

// ─── Custom Dropdown (same pattern as Applications page) ─────────────────────
interface DropdownOption { label: string; value: string }
interface DropdownProps {
  value: string;
  onChange: (v: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  fullWidth?: boolean;
  openUp?: boolean;
}

function Dropdown({ value, onChange, options, placeholder, fullWidth, openUp }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-3 bg-white/5 border rounded-xl px-4 py-3 text-sm text-white transition-all ${
          fullWidth ? "w-full" : ""
        } ${
          open
            ? "border-primary-accent ring-1 ring-primary-accent/30"
            : "border-white/10 hover:border-white/20"
        }`}
      >
        <span className={`flex-1 text-left ${selected ? "text-white" : "text-text-main/30"}`}>
          {selected?.label ?? placeholder ?? "Select…"}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-text-main/40 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className={`absolute z-50 left-0 w-full glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 ${
          openUp ? "bottom-full mb-2" : "top-full mt-2"
        }`}>
          <ul className="py-1.5 max-h-56">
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
                  {opt.value === value && <Check className="w-3.5 h-3.5 text-primary-accent" />}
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
export default function NewApplication() {
  const [companyName, setCompanyName] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [sector, setSector] = useState("");
  const [revenue, setRevenue] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [toast, setToast] = useState<"" | "saved" | "loaded">("");

  const sectorOptions: DropdownOption[] = SECTORS.map((s) => ({ label: s, value: s }));

  // Load draft from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("creditMindDraft");
    if (saved) {
      const d = JSON.parse(saved);
      setCompanyName(d.companyName ?? "");
      setGstNumber(d.gstNumber ?? "");
      setSector(d.sector ?? "");
      setRevenue(d.revenue ?? "");
      setLoanAmount(d.loanAmount ?? "");
      setToast("loaded");
      setTimeout(() => setToast(""), 3000);
    }
  }, []);

  const saveDraft = () => {
    localStorage.setItem(
      "creditMindDraft",
      JSON.stringify({ companyName, gstNumber, sector, revenue, loanAmount })
    );
    setToast("saved");
    setTimeout(() => setToast(""), 3000);
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!companyName || !sector || !revenue || !loanAmount) {
      alert("Please fill in all required fields.");
      return;
    }

    const { saveApplication, nextId, estimateRiskScore } = require("@/lib/appStore");
    
    const id = nextId();
    const revNum = parseFloat(revenue);
    const loanNum = parseFloat(loanAmount);
    const { score, recommendation: aiRec } = estimateRiskScore(revenue, loanAmount, sector);
    
    const newApp = {
      id,
      companyName,
      sector,
      gstNumber: gstNumber || "N/A",
      revenue: revNum,
      loanAmount: loanNum,
      status: "Pending Review" as const,
      submittedAt: new Date().toISOString(),
      riskScore: score,
      aiRecommendation: aiRec,
      debt: Math.round(revNum * 0.4),
      cashFlow: score >= 70 ? "Positive" : score >= 50 ? "Stable" : "Moderate",
      industryRisk: score >= 70 ? "Low" : score >= 50 ? "Medium" : "High",
      promoter: "Internal Management",
      recommendation: `AI predicts a ${aiRec} outcome based on the calculated risk score of ${score}/100. This is based on ${sector} sector norms and a revenue-to-loan ratio analysis.`,
      approvedAmount: "-",
      interestRate: "-",
      decisionReason: "Awaiting final human review and manual approval from the credit officer.",
    };

    saveApplication(newApp);
    localStorage.removeItem("creditMindDraft");
    window.location.href = `/analysis?id=${id}`;
  };

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="New Application" />

      {/* ── Toast ── */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 glass-card border border-green-400/30 bg-green-400/10 text-green-400 text-sm font-semibold px-5 py-3 rounded-2xl shadow-xl animate-fade-in">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {toast === "saved" ? "Draft saved successfully!" : "Draft loaded from last session."}
        </div>
      )}

      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">New Loan Application</h1>
          <p className="text-text-main/60">Fill in the company details and upload required documents for AI analysis.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary-accent" /> Company Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-main/80 mb-2">Company Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent/30 transition-all font-medium"
                    placeholder="e.g. Acme Corp"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main/80 mb-2">GST Number</label>
                  <input
                    type="text"
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent/30 transition-all font-medium"
                    placeholder="22AAAAA0000A1Z5"
                  />
                </div>

                {/* ── Custom Sector Dropdown ── */}
                <div>
                  <label className="block text-sm font-medium text-text-main/80 mb-2">Sector</label>
                  <Dropdown
                    value={sector}
                    onChange={setSector}
                    options={sectorOptions}
                    placeholder="Select a sector"
                    fullWidth
                    openUp
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main/80 mb-2">Annual Revenue (INR)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-main/30" />
                    <input
                      type="number"
                      value={revenue}
                      onChange={(e) => setRevenue(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent/30 transition-all font-medium"
                      placeholder="50000000"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-text-main/80 mb-2">Requested Loan Amount (INR)</label>
                <div className="relative">
                  <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-main/30" />
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-primary-accent focus:outline-none focus:ring-1 focus:ring-primary-accent/30 transition-all font-medium"
                    placeholder="10000000"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-accent" /> Document Upload
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <UploadZone label="Annual Report (Last 3 Years)" />
                <UploadZone label="Bank Statements (Last 6 Months)" />
                <UploadZone label="GST Returns" />
                <UploadZone label="Financial Statements" />
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                type="button"
                onClick={saveDraft}
                className="px-8 py-4 rounded-xl font-bold text-text-main/60 hover:text-white hover:bg-white/5 border border-white/5 hover:border-white/10 transition-all"
              >
                Save Draft
              </button>
              <button
                onClick={handleSubmit}
                className="bg-primary-accent text-primary-bg px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-secondary-accent transition-all cyan-glow-hover active:scale-95"
              >
                Run AI Credit Analysis <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Guidelines Side */}
          <div className="space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-primary-accent/20 bg-primary-accent/5">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary-accent" /> Guidelines
              </h3>
              <ul className="space-y-4 text-sm text-text-main/70">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-accent mt-1.5 shrink-0" />
                  Ensure all PDFs are OCR-readable for best AI extraction results.
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-accent mt-1.5 shrink-0" />
                  Financial statements must include Balance Sheet and P&L.
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-accent mt-1.5 shrink-0" />
                  AI analysis typically takes 30–60 seconds depending on document size.
                </li>
              </ul>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/5">
              <h3 className="text-sm font-bold text-white mb-4 opacity-50 uppercase tracking-widest text-center">AI Security</h3>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-primary-accent mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <p className="text-xs text-text-main/50">All documents are encrypted and processed in a secure SOC2 compliant environment.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function UploadZone({ label }: { label: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => setFile(f);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (file) {
    return (
      <div className="border-2 border-green-400/40 bg-green-400/5 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 transition-all">
        <div className="w-10 h-10 rounded-full bg-green-400/10 flex items-center justify-center mb-1">
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span className="text-xs font-bold text-green-400 text-center break-all">{file.name}</span>
        <span className="text-[10px] text-text-main/30">{formatSize(file.size)}</span>
        <button
          type="button"
          onClick={() => setFile(null)}
          className="text-[10px] text-text-main/30 hover:text-red-400 transition-colors mt-1"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all group ${
        dragging
          ? "border-primary-accent bg-primary-accent/10 scale-[1.01]"
          : "border-white/10 hover:border-primary-accent/40 hover:bg-primary-accent/5"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />
      <Upload className={`w-8 h-8 mb-3 transition-colors ${dragging ? "text-primary-accent" : "text-text-main/20 group-hover:text-primary-accent"}`} />
      <span className="text-xs font-bold text-text-main/60 group-hover:text-white mb-1 text-center">{label}</span>
      <span className="text-[10px] text-text-main/30">Drag &amp; Drop or <span className="text-primary-accent">Browse</span></span>
      <span className="text-[10px] text-text-main/20 mt-1">PDF, DOC, XLS accepted</span>
    </div>
  );
}

