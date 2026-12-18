// ARA 2009 Humanoid Balance Lab — core model. Builds intuition for humanoid balance: center-of-mass height, pendulum period, gait speed, stability margin and the capture point where the next step must land.
// A taller robot falls slower but lands harder: period grows with the square root of height.
export const AGENT = "ara2009";
export const PORT = 20090;
export const VERSION = "1.0.0";
export interface Field { key: string; en: string; pt: string; es: string; d: number; lo: number; hi: number; step: number; unit: string }
export interface Metric { key: string; label: string; unit: string; dec: number; value: number }
export const FIELDS: Field[] = [{"key": "height_m", "en": "Robot height", "pt": "Altura do robô", "es": "Altura del robot", "d": 1.7, "lo": 0.5, "hi": 2.2, "step": 0.05, "unit": "m"}, {"key": "mass_kg", "en": "Mass", "pt": "Massa", "es": "Masa", "d": 65, "lo": 5, "hi": 150, "step": 1, "unit": "kg"}, {"key": "step_length_m", "en": "Step length", "pt": "Comprimento do passo", "es": "Longitud del paso", "d": 0.45, "lo": 0.1, "hi": 1.2, "step": 0.05, "unit": "m"}, {"key": "step_time_s", "en": "Step time", "pt": "Tempo do passo", "es": "Tiempo del paso", "d": 0.6, "lo": 0.2, "hi": 2, "step": 0.05, "unit": "s"}, {"key": "sway_cm", "en": "Side sway", "pt": "Oscilação lateral", "es": "Oscilación lateral", "d": 6, "lo": 0, "hi": 30, "step": 0.5, "unit": "cm"}, {"key": "foot_length_m", "en": "Foot length", "pt": "Comprimento do pé", "es": "Longitud del pie", "d": 0.28, "lo": 0.1, "hi": 0.6, "step": 0.01, "unit": "m"}];
const mn = Math.min, mx = Math.max, sq = Math.sqrt, tn = Math.tan;
const cl = (x: number, a: number, b: number): number => Math.max(a, Math.min(b, x));
const ab = Math.abs;
void mn; void ab;
export function normalize(input: Record<string, unknown> = {}): Record<string, number> {
  const out: Record<string, number> = {};
  for (const f of FIELDS) {
    const raw = input[f.key];
    const v = typeof raw === "number" && Number.isFinite(raw) ? raw : f.d;
    out[f.key] = cl(v, f.lo, f.hi);
  }
  return out;
}
export function compute(raw: Record<string, unknown> = {}): Metric[] {
  const { height_m, mass_kg, step_length_m, step_time_s, sway_cm, foot_length_m } = normalize(raw);
  void [height_m, mass_kg, step_length_m, step_time_s, sway_cm, foot_length_m];
  return [
  { key: "com_m", label: "Center-of-mass height", unit: "m", dec: 2, value: 0.55*height_m },
  { key: "period_s", label: "Pendulum period", unit: "s", dec: 2, value: 2.0*3.14159*sq(0.55*height_m/9.81) },
  { key: "gait_ms", label: "Gait speed", unit: "m/s", dec: 2, value: step_length_m/step_time_s },
  { key: "margin_cm", label: "Stability margin", unit: "cm", dec: 1, value: foot_length_m*50.0-sway_cm },
  { key: "capture_m", label: "Capture point ahead", unit: "m", dec: 3, value: (step_length_m/step_time_s)*sq(0.55*height_m/9.81) },
  { key: "score", label: "Balance score", unit: "/100", dec: 1, value: cl(50.0+(foot_length_m*50.0-sway_cm)*3.0-(step_length_m/step_time_s)*12.0+10.0,0.0,100.0) }
  ];
}
export function scoreOf(ms: Metric[]): number { return ms.find((m) => m.key === "score")?.value ?? 0; }
export function verdict(score: number): string { return score >= 65 ? "good" : score >= 40 ? "mid" : "bad"; }
export function result(raw: Record<string, unknown> = {}): object {
  const ms = compute(raw);
  const metrics: Record<string, number> = {};
  for (const m of ms) metrics[m.key] = m.value;
  return { agente: AGENT, input: normalize(raw), metrics, score: scoreOf(ms), verdict: verdict(scoreOf(ms)) };
}
