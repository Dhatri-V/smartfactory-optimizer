import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Factory, Calculator, LineChart, Cpu, Settings, ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Calculator, title: "LP Solver", desc: "Grid-search algorithm finds the exact profit-maximizing mix." },
  { icon: LineChart, title: "Real-time Charts", desc: "Visual resource utilization and constraint analysis." },
  { icon: Cpu, title: "Business Insights", desc: "Auto-identifies bottlenecks and profit improvements." },
  { icon: Settings, title: "Editable Scenarios", desc: "Change any parameter and re-optimize instantly." },
];

const steps = [
  { n: "1", label: "Configure", detail: "Set resource limits & product costs" },
  { n: "2", label: "Optimize", detail: "LP solver finds the best mix" },
  { n: "3", label: "Insights", detail: "Review profit, utilization & recommendations" },
];

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="h-full flex flex-col overflow-hidden">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="flex-[3] relative bg-slate-900 text-white flex items-center overflow-hidden min-h-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900/40 z-0" />

        <div className="relative z-10 w-full container max-w-screen-xl mx-auto px-8 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <div className="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-sm font-medium text-teal-300">
              <Factory className="mr-2 h-4 w-4" /> Operations Research Project
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold tracking-tight leading-tight">
              SmartFactory<br />
              <span className="text-teal-400">Optimizer</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-[520px] leading-relaxed">
              Manufacturing Decision Support System using Operations Research and Linear Programming to maximize profit while respecting all resource constraints.
            </p>
            <ul className="space-y-1.5 text-sm text-slate-400">
              {["Mathematically provable optimal solution", "Interactive constraint editor", "Auto-generated business insights"].map(t => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-teal-400 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button
                size="lg"
                className="h-13 px-8 text-base bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-full group shadow-lg shadow-teal-500/20"
                onClick={() => setLocation("/dashboard")}
                data-testid="button-launch-dashboard"
              >
                Launch Dashboard
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden lg:flex items-center justify-center h-72"
          >
            <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm drop-shadow-2xl">
              <path d="M40 280 L360 280 L360 120 L260 120 L260 80 L140 80 L140 160 L40 160 Z" fill="url(#g1)" fillOpacity="0.85" />
              <rect x="70" y="200" width="28" height="50" rx="4" fill="#14B8A6" opacity="0.9" />
              <rect x="170" y="130" width="28" height="50" rx="4" fill="#14B8A6" opacity="0.9" />
              <rect x="270" y="160" width="28" height="50" rx="4" fill="#14B8A6" opacity="0.9" />
              <circle cx="200" cy="180" r="90" stroke="#14B8A6" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.5" />
              <circle cx="200" cy="180" r="55" stroke="#0EA5E9" strokeWidth="1" strokeDasharray="5 5" opacity="0.35" />
              <defs>
                <linearGradient id="g1" x1="200" y1="80" x2="200" y2="280" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#334155" />
                  <stop offset="1" stopColor="#0F172A" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ── Feature strip ────────────────────────────────── */}
      <section className="flex-[1] bg-background border-t flex items-center min-h-0">
        <div className="w-full container max-w-screen-xl mx-auto px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
                  <f.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it Works strip ───────────────────────────── */}
      <section className="bg-muted/40 border-t flex items-center min-h-0" style={{ flex: "0 0 auto", paddingTop: "0.875rem", paddingBottom: "0.875rem" }}>
        <div className="w-full container max-w-screen-xl mx-auto px-8">
          <div className="flex items-center gap-4 justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mr-4">How it works</span>
            {steps.map((s, i) => (
              <div key={s.n} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">{s.n}</div>
                  <div>
                    <p className="text-sm font-semibold leading-none">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.detail}</p>
                  </div>
                </div>
                {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground mx-1 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
