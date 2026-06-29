import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown } from "lucide-react";

export default function Algorithm() {
  const steps = [
    {
      num: 1,
      title: "User Input",
      desc: "Manager enters resource limits and product profit/requirements."
    },
    {
      num: 2,
      title: "Define Decision Variables",
      desc: "x₁ = Chairs, x₂ = Tables, x₃ = Cupboards (unknown quantities)"
    },
    {
      num: 3,
      title: "Form Objective Function",
      desc: "Z = 500x₁ + 900x₂ + 1500x₃ (Maximize)"
    },
    {
      num: 4,
      title: "Apply Constraints",
      desc: "4x₁+7x₂+12x₃ ≤ 300 (Wood), 2x₁+4x₂+7x₃ ≤ 200 (Labor), 1x₁+3x₂+5x₃ ≤ 120 (Machine), x₁,x₂,x₃ ≥ 0"
    },
    {
      num: 5,
      title: "LP Solver Executes",
      desc: "Grid search over all feasible integer combinations"
    },
    {
      num: 6,
      title: "Optimal Solution Found",
      desc: "Quantities that maximize Z without violating constraints"
    },
    {
      num: 7,
      title: "Charts & Reports Generated",
      desc: "Visual output for management decision-making"
    }
  ];

  return (
    <div className="h-full overflow-y-auto"><div className="container max-w-screen-md mx-auto px-4 py-8 space-y-8 pb-20">
      <div className="space-y-2 text-center mb-12">
        <h1 className="text-3xl font-display font-bold">Algorithm Workflow</h1>
        <p className="text-muted-foreground text-lg">Step-by-step execution of the optimization process.</p>
      </div>

      <div className="space-y-4 flex flex-col items-center">
        {steps.map((step, index) => (
          <div key={step.num} className="w-full flex flex-col items-center">
            <Card className="w-full max-w-lg border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-muted-foreground font-mono text-sm">{step.desc}</p>
                </div>
              </CardContent>
            </Card>
            
            {index < steps.length - 1 && (
              <div className="py-2 text-muted-foreground">
                <ArrowDown className="h-6 w-6" />
              </div>
            )}
          </div>
        ))}
      </div>

      <Card className="mt-12 bg-muted/50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-2">Algorithm Complexity</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            For this specific problem with bounded integer resources and 3 variables, the solver uses a highly optimized bounded grid search. It evaluates <code className="bg-background px-1 py-0.5 rounded border text-foreground">O(maxX × maxY)</code> combinations, where <code className="bg-background px-1 py-0.5 rounded border text-foreground">maxZ</code> is computed analytically for the innermost loop. This provides an exact optimal integer solution in milliseconds, perfectly suited for factory scale daily planning. For larger scale problems with more variables, a Simplex or Branch-and-Bound algorithm would be used.
          </p>
        </CardContent>
      </Card>
    </div></div>
  );
}
