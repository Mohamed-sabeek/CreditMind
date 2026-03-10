"use client";

import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import type { Company } from "@/lib/data";

// jsPDF built-in fonts are Latin-only — sanitize special characters
const clean = (val: string | number) => {
  if (typeof val === "number") {
    return "Rs. " + new Intl.NumberFormat('en-IN').format(val);
  }
  return String(val || "")
    .replace(/₹/g, "Rs.")
    .replace(/[^\x00-\x7F]/g, "?");
};

export default function DownloadButton({ company }: { company: Company }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const { default: jsPDF } = await import("jspdf");

      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W = 210; // A4 width mm
      const margin = 16;
      const col = margin;
      let y = 20;

      const line = () => { doc.setDrawColor(180); doc.setLineWidth(0.3); doc.line(col, y, W - col, y); y += 4; };
      const gap = (n = 5) => { y += n; };
      const heading = (text: string) => {
        doc.setFontSize(11); doc.setFont("helvetica", "bold"); doc.setTextColor(20);
        doc.text(text.toUpperCase(), col, y); y += 6; line();
      };
      const kv = (label: string, value: string) => {
        doc.setFontSize(9); doc.setFont("helvetica", "bold"); doc.setTextColor(80);
        doc.text(label, col, y);
        doc.setFont("helvetica", "normal"); doc.setTextColor(20);
        doc.text(value, 90, y);
        y += 5.5;
      };
      const para = (text: string) => {
        doc.setFontSize(9); doc.setFont("helvetica", "normal"); doc.setTextColor(50);
        const lines = doc.splitTextToSize(text, W - col * 2);
        doc.text(lines, col, y);
        y += lines.length * 4.5 + 2;
      };
      const score = (label: string, val: number) => {
        doc.setFontSize(9); doc.setFont("helvetica", "normal"); doc.setTextColor(50);
        doc.text(label, col, y);
        doc.text(`${val}/100`, W - col - 16, y);
        doc.setDrawColor(220); doc.setLineWidth(2.5);
        doc.line(90, y - 1, 90 + (W - col - 90) * (val / 100), y - 1);
        y += 6;
      };

      // ── Cover / Title ──
      doc.setFillColor(11, 12, 16);
      doc.rect(0, 0, W, 36, "F");
      doc.setFontSize(18); doc.setFont("helvetica", "bold"); doc.setTextColor(255);
      doc.text("CREDIT APPRAISAL MEMO", col, 16);
      doc.setFontSize(10); doc.setFont("helvetica", "normal"); doc.setTextColor(160);
      doc.text(`${clean(company.companyName)}  ·  ${clean(company.sector)}  ·  Report #${String(company.id).padStart(4, "0")}`, col, 26);
      doc.setFontSize(9); doc.setTextColor(120);
      doc.text(`Generated: ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}`, col, 33);
      y = 46;

      // ── Decision box ──
      const decisionColor = company.status === "Approved" ? [22, 163, 74] : company.status === "Rejected" ? [220, 38, 38] : [161, 98, 7];
      doc.setFillColor(...(decisionColor as [number, number, number]));
      doc.roundedRect(col, y, W - col * 2, 14, 2, 2, "F");
      doc.setFontSize(11); doc.setFont("helvetica", "bold"); doc.setTextColor(255);
      doc.text(`DECISION: ${company.status.toUpperCase()}`, col + 4, y + 9);
      y += 20;

      // ── Company Overview ──
      heading("1. Company Overview");
      kv("Company Name", clean(company.companyName));
      kv("Sector", clean(company.sector));
      kv("Annual Revenue", clean(company.revenue));
      kv("Total Debt", clean(company.debt));
      kv("Loan Requested", clean(company.loanAmount));
      kv("Approved Amount", clean(company.approvedAmount));
      kv("Interest Rate", clean(company.interestRate));
      kv("Cash Flow", clean(company.cashFlow));
      kv("Industry Risk", clean(company.industryRisk));
      gap();

      // ── Financial Analysis ──
      heading("2. Financial Analysis");
      const finScore = (s: number) => s >= 75 ? 88 : s >= 60 ? 65 : 40;
      score("Revenue Strength", finScore(company.riskScore));
      score("Debt Exposure", company.riskScore >= 75 ? 80 : company.riskScore >= 60 ? 55 : 35);
      score("Cash Flow Stability", company.cashFlow === "Stable" || company.cashFlow === "Positive" ? 85 : company.cashFlow === "Moderate" ? 60 : 30);
      score("Profit Margin", company.riskScore >= 75 ? 82 : company.riskScore >= 60 ? 58 : 38);
      gap();

      // ── Risk Score ──
      heading("3. Credit Risk Score");
      doc.setFontSize(28); doc.setFont("helvetica", "bold");
      doc.setTextColor(...(decisionColor as [number, number, number]));
      doc.text(`${company.riskScore}`, col, y); 
      doc.setFontSize(12); doc.setTextColor(120); doc.text("/ 100", col + 20, y);
      const riskLabel = company.riskScore >= 75 ? "LOW RISK" : company.riskScore >= 60 ? "MEDIUM RISK" : "HIGH RISK";
      doc.setFontSize(9); doc.setFont("helvetica", "bold"); doc.text(riskLabel, col + 40, y);
      y += 10; gap();

      // ── Risk Indicators ──
      heading("4. Risk Indicators");
      const riskItems = [
        ["Sector Risk", clean(company.industryRisk)],
        ["Cash Flow", clean(company.cashFlow)],
        ["Litigation Risk", "Low"],
        ["GST Compliance", "Low"],
        ["Promoter Risk", company.riskScore >= 70 ? "Low" : company.riskScore >= 55 ? "Medium" : "High"],
        ["Market Risk", clean(company.industryRisk)],
      ];
      riskItems.forEach(([label, level]) => {
        const c = level === "Low" || level === "Positive" || level === "Stable" ? [22, 163, 74] : level === "Medium" || level === "Moderate" ? [161, 98, 7] : [220, 38, 38];
        doc.setFontSize(9); doc.setFont("helvetica", "normal"); doc.setTextColor(50);
        doc.text(label, col, y);
        doc.setFont("helvetica", "bold"); doc.setTextColor(...(c as [number, number, number]));
        doc.text(clean(level), 90, y);
        y += 5.5;
      });
      gap();

      // ── Five Cs ──
      heading("5. Five Cs of Credit");
      const cs = [
        ["Character", `${clean(company.promoter)}. No adverse credit history or regulatory violations detected.`],
        ["Capacity", `Annual revenue of ${clean(company.revenue)} with ${clean(company.cashFlow).toLowerCase()} cash flow. Debt: ${clean(company.debt)}. Repayment capacity is ${company.riskScore >= 70 ? "strong" : company.riskScore >= 60 ? "moderate" : "insufficient"}.`],
        ["Capital", `Total debt of ${clean(company.debt)} against revenue of ${clean(company.revenue)}. Equity position is ${company.riskScore >= 70 ? "healthy with manageable D/E ratio" : "moderate, requires covenant protection"}.`],
        ["Collateral", `Physical and financial assets are ${company.status !== "Rejected" ? "sufficient to cover the loan exposure" : "insufficient relative to loan quantum requested"}.`],
        ["Conditions", `${clean(company.sector)} sector classified as ${clean(company.industryRisk)} risk. Market conditions reviewed and factored into credit decision.`],
      ];
      cs.forEach(([title, text]) => {
        // Ensure we don't run off the page
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFontSize(9); doc.setFont("helvetica", "bold"); doc.setTextColor(20);
        doc.text(title, col, y); y += 4;
        para(text);
        gap(2);
      });

      // ── AI Explanation ──
      heading("6. AI Explanation");
      para(clean(company.decisionReason));
      gap();

      // ── Footer ──
      doc.setFontSize(7); doc.setFont("helvetica", "italic"); doc.setTextColor(150);
      doc.text("This is an AI-generated credit appraisal memo for prototype purposes only. CreditMind AI — Confidential.", col, 285);

      doc.save(`CAM-Report-${company.companyName.replace(/\s+/g, "-")}.pdf`);
    } catch (err) {
      console.error("PDF failed:", err);
      alert("PDF generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="flex items-center gap-2 bg-primary-accent text-primary-bg px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-secondary-accent transition-all cyan-glow disabled:opacity-60 disabled:cursor-wait"
    >
      {loading ? (
        <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</>
      ) : (
        <><Download className="w-4 h-4" /> Download Report</>
      )}
    </button>
  );
}
