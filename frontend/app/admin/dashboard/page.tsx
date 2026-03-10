import Sidebar from "@/components/Sidebar";
import { 
  Users, 
  Settings, 
  BarChart2, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp,
  Filter,
  Download
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-primary-bg">
      <Sidebar active="Admin" />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Systems Overview</h1>
            <p className="text-text-main/60">Global analytics and administrative controls.</p>
          </div>
          <div className="flex gap-4">
             <button className="glass-card px-4 py-2 rounded-xl text-sm font-bold text-white flex items-center gap-2 hover:bg-white/5">
               <Download className="w-4 h-4" /> Export Stats
             </button>
             <button className="bg-primary-accent text-primary-bg px-4 py-2 rounded-xl text-sm font-bold hover:bg-secondary-accent transition-all cyan-glow">
               System Settings
             </button>
          </div>
        </header>

        {/* Admin Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <AdminWidget label="Total Across Network" value="1,284" icon={<Users className="w-5 h-5" />} color="text-primary-accent" />
          <AdminWidget label="Avg. Approval Rate" value="64.2%" icon={<CheckCircle className="w-5 h-5" />} color="text-green-400" />
          <AdminWidget label="Avg. Risk Score" value="58/100" icon={<TrendingUp className="w-5 h-5" />} color="text-yellow-400" />
          <AdminWidget label="Rejected (MTD)" value="142" icon={<XCircle className="w-5 h-5" />} color="text-red-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section (Visualized with CSS) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-lg font-bold text-white">Application Volume by Sector</h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-primary-accent/10 text-primary-accent text-[10px] font-bold">Monthly</span>
                </div>
              </div>
              
              <div className="flex items-end justify-between h-48 gap-4 px-4">
                <ChartBar height="h-[80%]" label="SaaS" color="bg-primary-accent" />
                <ChartBar height="h-[60%]" label="Mfg" color="bg-primary-accent/60" />
                <ChartBar height="h-[95%]" label="Energy" color="bg-primary-accent" />
                <ChartBar height="h-[40%]" label="Retail" color="bg-primary-accent/40" />
                <ChartBar height="h-[70%]" label="Logistics" color="bg-primary-accent/80" />
                <ChartBar height="h-[20%]" label="Agri" color="bg-primary-accent/20" />
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl border border-white/5">
              <h3 className="text-lg font-bold text-white mb-6">Recent System Logs</h3>
              <div className="space-y-4">
                 <LogItem user="Sabee" action="Approved #CAM-40291" time="2 mins ago" />
                 <LogItem user="System AI" action="Generated Report #CAM-40295" time="15 mins ago" />
                 <LogItem user="Sarah Smith" action="Flagged Conflict #CAM-40288" time="1 hour ago" />
                 <LogItem user="Admin" action="Updated Risk Model v2.4" time="3 hours ago" />
              </div>
            </div>
          </div>

          {/* Distribution Sidebar */}
          <div className="glass-card p-8 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-white mb-8">Risk Distribution</h3>
            <div className="space-y-8">
               <DistributionItem label="Low Risk (80-100)" count="420" percentage={32.7} color="bg-green-400" />
               <DistributionItem label="Medium Risk (50-79)" count="642" percentage={50.0} color="bg-yellow-400" />
               <DistributionItem label="High Risk (0-49)" count="222" percentage={17.3} color="bg-red-400" />
            </div>
            
            <div className="mt-12 p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
              <p className="text-xs text-text-main/50 mb-2 font-medium">Model Confidence</p>
              <p className="text-3xl font-bold text-white">98.2%</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function AdminWidget({ label, value, icon, color }: { label: string, value: string, icon: React.ReactNode, color: string }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5">
      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:bg-primary-accent/10">
        <span className={color}>{icon}</span>
      </div>
      <p className="text-[10px] font-bold text-text-main/40 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function ChartBar({ height, label, color }: { height: string, label: string, color: string }) {
  return (
    <div className="flex flex-col items-center flex-1">
      <div className={`w-full ${height} ${color} rounded-t-lg shadow-[0_0_15px_rgba(102,252,241,0.1)]`}></div>
      <span className="text-[10px] font-bold text-text-main/30 mt-4 uppercase tracking-tighter">{label}</span>
    </div>
  );
}

function LogItem({ user, action, time }: { user: string, action: string, time: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-text-main/50">{user.charAt(0)}</div>
        <div>
          <p className="text-xs font-bold text-white">{user} <span className="font-normal text-text-main/40 ml-1">{action}</span></p>
        </div>
      </div>
      <span className="text-[10px] text-text-main/30 font-medium">{time}</span>
    </div>
  );
}

function DistributionItem({ label, count, percentage, color }: { label: string, count: string, percentage: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-text-main/60">{label}</span>
        <span className="text-white">{count}</span>
      </div>
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
