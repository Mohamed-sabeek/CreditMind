import { FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ApplicationCardProps {
  company: string;
  sector: string;
  amount: string;
  score: number;
  status: 'Approved' | 'Pending' | 'Rejected';
}

export default function ApplicationCard({ company, sector, amount, score, status }: ApplicationCardProps) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary-accent/30 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary-accent">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-bold">{company}</h3>
            <p className="text-text-main/40 text-xs">{sector}</p>
          </div>
        </div>
        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
          status === 'Approved' ? 'bg-green-400/10 text-green-400' : 
          status === 'Rejected' ? 'bg-red-400/10 text-red-400' : 
          'bg-yellow-400/10 text-yellow-400'
        }`}>
          {status}
        </span>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-xs text-text-main/50">Loan Amount</span>
          <span className="text-sm font-bold text-white">₹{amount}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-text-main/50">Risk Score</span>
          <span className={`text-sm font-bold ${score > 70 ? 'text-green-400' : score > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
            {score}/100
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${score > 70 ? 'bg-green-400' : score > 50 ? 'bg-yellow-400' : 'bg-red-400'}`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>

      <Link href="/reports" className="w-full py-3 bg-white/5 rounded-xl text-xs font-bold text-text-main/60 flex items-center justify-center gap-2 group-hover:bg-primary-accent group-hover:text-primary-bg transition-all">
        View Full Analysis <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
