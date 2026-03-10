"use client";

import { useEffect, useState } from 'react';
import Sidebar from "@/components/Sidebar";
import { Loader2, ShieldCheck, Search, FileText, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function AnalysisLoading() {
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);

  const steps = [
    { label: "Initializing secure environment...", icon: <ShieldCheck className="w-5 h-5" /> },
    { label: "Analyzing financial documents (P&L, Balance Sheet)...", icon: <FileText className="w-5 h-5" /> },
    { label: "Scanning external intelligence & legal records...", icon: <Search className="w-5 h-5" /> },
    { label: "Evaluating sectoral risk & market trends...", icon: <TrendingUp className="w-5 h-5" /> },
    { label: "Calculating final credit risk score...", icon: <CheckCircle2 className="w-5 h-5" /> },
  ];

  useEffect(() => {
    if (step < steps.length) {
      const timer = setTimeout(() => {
        setStep(step + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setComplete(true);
    }
  }, [step]);

  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="New Application" />
      
      <main className="flex-1 ml-64 p-8 flex flex-col items-center justify-center">
        {!complete ? (
          <div className="max-w-md w-full text-center">
            <div className="relative w-32 h-32 mx-auto mb-12">
              <div className="absolute inset-0 rounded-full border-4 border-primary-accent/10"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-primary-accent animate-spin shadow-[0_0_20px_rgba(102,252,241,0.4)]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-white">{Math.round((step / steps.length) * 100)}%</span>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-white mb-4">Running AI Analysis</h1>
            <p className="text-text-main/60 mb-12">Please do not refresh the page. Our agents are evaluating the application.</p>

            <div className="space-y-4 text-left">
              {steps.map((s, i) => (
                <div key={i} className={`flex items-center gap-4 transition-all duration-500 ${i <= step ? 'opacity-100' : 'opacity-20'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${i < step ? 'bg-green-400/20 text-green-400' : i === step ? 'bg-primary-accent/20 text-primary-accent' : 'bg-white/5 text-text-main/30'}`}>
                    {i < step ? <CheckCircle2 className="w-5 h-5" /> : i === step ? <Loader2 className="w-5 h-5 animate-spin" /> : s.icon}
                  </div>
                  <span className={`text-sm font-medium ${i === step ? 'text-white' : 'text-text-main/50'}`}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl w-full"
          >
            <div className="glass-card p-10 rounded-3xl border border-primary-accent/30 text-center mb-8 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-accent to-transparent"></div>
               
               <div className="w-20 h-20 bg-green-400/20 rounded-full flex items-center justify-center text-green-400 mx-auto mb-6">
                 <CheckCircle2 className="w-10 h-10" />
               </div>
               
               <h2 className="text-4xl font-bold text-white mb-4">Analysis Complete</h2>
               <p className="text-text-main/60 mb-10 max-w-lg mx-auto">AI has processed all documents and external signals. A risk score of <span className="text-primary-accent font-bold">72/100</span> has been calculated.</p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                 <SummaryItem label="Financial Stability" value="Strong" color="text-green-400" />
                 <SummaryItem label="External Risk" value="Moderate" color="text-yellow-400" />
                 <SummaryItem label="Sector Outlook" value="Positive" color="text-green-400" />
               </div>

               <Link href={typeof window !== 'undefined' ? `/reports/${new URLSearchParams(window.location.search).get('id') || '1'}` : '/reports/1'} className="bg-primary-accent text-primary-bg px-10 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto w-fit hover:bg-secondary-accent transition-all cyan-glow-hover">
                 View Full CAM Report <ArrowRight className="w-5 h-5" />
               </Link>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function SummaryItem({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
      <p className="text-[10px] uppercase tracking-widest text-text-main/40 font-bold mb-2">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
