export interface Rule {
  id: string;
  keywords: string[];
  severity: "low" | "medium" | "high" | "critical";
  reason: string;
}

// TODO: replace with real rules for your industry
export const RULES: Rule[] = [
  { id: "R1", keywords: ["overdue", "expired"], severity: "high", reason: "Deadline or validity has passed." },
  { id: "R2", keywords: ["safety", "incident"], severity: "critical", reason: "Possible safety or compliance incident." },
];

const ORDER = ["low", "medium", "high", "critical"] as const;

export function assess(text: string) {
  const lower = text.toLowerCase();
  const hits = RULES.filter((r) => r.keywords.some((k) => lower.includes(k)));
  const top = hits.reduce<number>((m, r) => Math.max(m, ORDER.indexOf(r.severity)), 0);
  return {
    severity: ORDER[top],
    triggered: hits.map((r) => ({ id: r.id, reason: r.reason })),
  };
}