import type { Company, ApplicationStatus } from "./data";

const KEY = "creditMindApplications";

export function getLocalApplications(): Company[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveApplication(app: Company): void {
  if (typeof window === "undefined") return;
  const existing = getLocalApplications();
  const updated = [...existing, app];
  localStorage.setItem(KEY, JSON.stringify(updated));
}

/** Generate a new unique ID (always > 10 to avoid clashing with seed data) */
export function nextId(): number {
  const apps = getLocalApplications();
  const max = apps.reduce((acc, a) => Math.max(acc, a.id), 10);
  return max + 1;
}

/** Update the status of an existing local application */
export function updateApplicationStatus(id: number, status: ApplicationStatus): void {
  if (typeof window === "undefined") return;
  const existing = getLocalApplications();
  const index = existing.findIndex(a => a.id === id);
  if (index !== -1) {
    existing[index].status = status;
    localStorage.setItem(KEY, JSON.stringify(existing));
  }
}

/** Generate a prototype risk score and recommendation from basic form data */
export function estimateRiskScore(revenue: string, loanAmount: string, sector: string): { score: number, recommendation: 'APPROVE' | 'REJECT' | 'NEUTRAL' } {
  const rev = parseFloat(revenue.replace(/[^0-9.]/g, "")) || 0;
  const loan = parseFloat(loanAmount.replace(/[^0-9.]/g, "")) || 0;
  const ratio = rev > 0 ? loan / rev : 1;
  let base = ratio < 0.3 ? 80 : ratio < 0.6 ? 65 : ratio < 1 ? 50 : 35;
  // Sector modifier
  const highRisk = ["Logistics", "Automobile", "Real Estate"];
  const lowRisk = ["Software", "Pharmaceutical", "Agriculture"];
  if (highRisk.includes(sector)) base -= 8;
  if (lowRisk.includes(sector)) base += 8;
  
  const score = Math.max(20, Math.min(95, base));
  let recommendation: 'APPROVE' | 'REJECT' | 'NEUTRAL' = 'NEUTRAL';
  if (score >= 70) recommendation = 'APPROVE';
  else if (score < 50) recommendation = 'REJECT';

  return { score, recommendation };
}
