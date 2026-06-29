import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, TrendingUp, Settings, Target, Lock, Map, Award, Globe } from "lucide-react";

export default function ORConcepts() {
  const concepts = [
    {
      title: "What is Operations Research?",
      icon: Compass,
      desc: "Mathematical approach to complex decision-making. Uses models, algorithms, and data to find optimal solutions.",
      badge: "Foundation"
    },
    {
      title: "Linear Programming",
      icon: TrendingUp,
      desc: "Optimization technique for linear objective functions subject to linear constraints. Developed post-WWII for resource allocation.",
      badge: "Method"
    },
    {
      title: "Decision Variables",
      icon: Settings,
      desc: "The unknowns we solve for: x₁ (Chairs), x₂ (Tables), x₃ (Cupboards). Represent the quantities to produce.",
      badge: "Input"
    },
    {
      title: "Objective Function",
      icon: Target,
      desc: "The function we maximize: Z = P₁x₁ + P₂x₂ + P₃x₃. Represents total profit.",
      badge: "Goal"
    },
    {
      title: "Constraints",
      icon: Lock,
      desc: "Resource limits expressed as inequalities. Wood, Labor, Machine constraints define the feasible region.",
      badge: "Limits"
    },
    {
      title: "Feasible Region",
      icon: Map,
      desc: "The set of all solutions satisfying all constraints simultaneously. Optimal solution lies at a vertex of this region.",
      badge: "Space"
    },
    {
      title: "Optimal Solution",
      icon: Award,
      desc: "The specific feasible solution that maximizes the objective function. Found by the simplex or grid-search method.",
      badge: "Result"
    },
    {
      title: "Real-world Applications",
      icon: Globe,
      desc: "Supply chain, airline scheduling, portfolio optimization, energy grid management, hospital resource allocation.",
      badge: "Context"
    }
  ];

  return (
    <div className="h-full overflow-y-auto"><div className="container max-w-screen-xl mx-auto px-4 py-8 space-y-8 pb-20">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-display font-bold">Operations Research Concepts</h1>
        <p className="text-muted-foreground text-lg">Understanding the mathematical principles behind the optimizer.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concepts.map((concept, idx) => (
          <Card key={idx} className="hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-3 text-lg">
                <div className="p-2 bg-primary/10 rounded-md">
                  <concept.icon className="h-5 w-5 text-primary" />
                </div>
                {concept.title}
              </CardTitle>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-muted rounded-full text-muted-foreground">
                {concept.badge}
              </span>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {concept.desc}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div></div>
  );
}
