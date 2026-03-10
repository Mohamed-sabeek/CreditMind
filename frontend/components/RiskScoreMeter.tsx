export default function RiskScoreMeter({ score }: { score: number }) {
  const getColor = () => {
    if (score > 70) return '#4ade80'; // green-400
    if (score > 50) return '#facc15'; // yellow-400
    return '#f87171'; // red-400
  };

  const getLabel = () => {
    if (score > 70) return 'Low Risk';
    if (score > 50) return 'Medium Risk';
    return 'High Risk';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <circle 
            cx="50" cy="50" r="40" 
            fill="transparent" 
            stroke={getColor()} 
            strokeWidth="8" 
            strokeDasharray={`${score * 2.51} 251`} 
            strokeLinecap="round" 
            className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-90">
          <span className="text-5xl font-bold text-white tracking-tighter">{score}</span>
          <span className="text-[10px] font-bold text-text-main/40 uppercase tracking-widest mt-1">Score</span>
        </div>
      </div>
      <div className="mt-4 px-4 py-1 rounded-full bg-white/5 border border-white/10">
        <span className="text-xs font-bold text-white uppercase tracking-widest">{getLabel()}</span>
      </div>
    </div>
  );
}
