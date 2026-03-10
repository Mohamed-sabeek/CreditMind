import { Upload, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function UploadBox({ label }: { label: string }) {
  const [uploaded, setUploaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpload = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUploaded(true);
    }, 1500);
  };

  return (
    <div 
      onClick={handleUpload}
      className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center transition-all cursor-pointer relative overflow-hidden group ${
        uploaded ? 'border-green-400/50 bg-green-400/5' : 'border-white/10 hover:border-primary-accent/40 hover:bg-primary-accent/5'
      }`}
    >
      {loading && (
        <div className="absolute inset-0 bg-secondary-bg/80 flex items-center justify-center z-10 transition-opacity">
          <div className="w-6 h-6 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {uploaded ? (
        <>
          <CheckCircle2 className="w-8 h-8 text-green-400 mb-2" />
          <span className="text-xs font-bold text-white mb-1">{label}</span>
          <span className="text-[10px] text-green-400/60 flex items-center gap-1">
            Verified & Encrypted
          </span>
          <button 
            onClick={(e) => { e.stopPropagation(); setUploaded(false); }}
            className="absolute top-2 right-2 p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-3 h-3 text-text-main/40" />
          </button>
        </>
      ) : (
        <>
          <Upload className="w-8 h-8 text-text-main/20 group-hover:text-primary-accent mb-3 transition-colors" />
          <span className="text-xs font-bold text-text-main/60 group-hover:text-white mb-1">{label}</span>
          <span className="text-[10px] text-text-main/30">Drag & Drop or Click</span>
        </>
      )}
    </div>
  );
}
