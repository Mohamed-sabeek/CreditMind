import Navbar from "@/components/Navbar";
import { ArrowRight, ShieldCheck, Zap, BarChart3, FileText, Search } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-6">
      <Navbar />
      
      {/* Hero Section */}
      <section id="hero" className="max-w-7xl mx-auto flex flex-col items-center text-center mt-20 mb-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/10 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary-accent animate-pulse"></span>
          <span className="text-xs font-semibold tracking-wider text-primary-accent uppercase">Real-time AI Credit Insights</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
          AI Powered Corporate <br />
          <span className="text-primary-accent">Credit Intelligence</span>
        </h1>
        
        <p className="text-lg md:text-xl text-text-main/70 max-w-2xl mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Automate corporate loan risk analysis and generate explainable lending decisions in minutes. 
          Powered by deep financial document parsing and external intelligence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link href="/login" className="bg-primary-accent text-primary-bg px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-secondary-accent transition-all cyan-glow-hover group">
            Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="glass-card text-white px-8 py-4 rounded-xl font-bold border border-white/5 hover:bg-white/5 transition-all">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto mb-32" style={{ scrollMarginTop: '6rem' }}>
        <h2 className="text-3xl font-bold text-white text-center mb-16">Advanced Credit Capabilities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<FileText className="w-6 h-6" />}
            title="AI Document Analyzer" 
            desc="Automatically extracts financial insights from balance sheets and tax returns." 
          />
          <FeatureCard 
            icon={<Search className="w-6 h-6" />}
            title="Research Agent" 
            desc="Deep-web search for news, legal disputes, and emerging sector-specific risks." 
          />
          <FeatureCard 
            icon={<BarChart3 className="w-6 h-6" />}
            title="Risk Scoring Engine" 
            desc="Multi-dimensional creditworthiness calculated using 200+ financial signals." 
          />
          <FeatureCard 
            icon={<Zap className="w-6 h-6" />}
            title="CAM Report Generator" 
            desc="Instantly generates standard Credit Appraisal Memos with AI reasoning." 
          />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-5xl mx-auto mb-32" style={{ scrollMarginTop: '6rem' }}>
        <h2 className="text-3xl font-bold text-white text-center mb-16">The Intelligent Workflow</h2>
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block"></div>
          
          <Step num="1" title="Document Ingestion" desc="Upload company PDFs, bank statements, and tax returns to the secure portal." />
          <Step num="2" title="Financial Extraction" desc="AI parses messy documents into structured financial data and cash flow models." reversed />
          <Step num="3" title="Intelligence Gathering" desc="Research agents scan legal records, news portals, and sectoral trends." />
          <Step num="4" title="Risk Evaluation" desc="Scoring engine evaluates repayment capacity and probability of default." reversed />
          <Step num="5" title="Decision Support" desc="System generates a full CAM report and a final loan recommendation." />
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/5 pt-12 mt-20 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8" style={{ scrollMarginTop: '6rem' }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary-accent rounded flex items-center justify-center">
            <span className="text-primary-bg text-xs font-bold">C</span>
          </div>
          <span className="font-bold text-white tracking-tight">CreditMind AI</span>
        </div>
        <div className="flex gap-8 text-sm text-text-main/50">
          <Link href="#" className="hover:text-primary-accent">Contact</Link>
          <Link href="#" className="hover:text-primary-accent">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary-accent">Terms of Service</Link>
        </div>
        <p className="text-sm text-text-main/30">&copy; 2024 CreditMind AI. All rights reserved.</p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-primary-accent/30 transition-all group">
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary-accent mb-6 group-hover:bg-primary-accent/10 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-text-main/60 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function Step({ num, title, desc, reversed }: { num: string, title: string, desc: string, reversed?: boolean }) {
  return (
    <div className={`flex items-start gap-8 mb-16 ${reversed ? 'md:flex-row-reverse' : ''}`}>
      <div className="w-16 h-16 rounded-full glass-card border border-primary-accent flex items-center justify-center text-primary-accent text-2xl font-bold z-10 shrink-0">
        {num}
      </div>
      <div className={`flex flex-col ${reversed ? 'md:text-right' : ''}`}>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-text-main/60 max-w-md">{desc}</p>
      </div>
    </div>
  );
}
