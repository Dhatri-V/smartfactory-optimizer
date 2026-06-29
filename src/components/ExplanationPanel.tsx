import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { OptimizationResult, ProductConfig, Resources } from '@/utils/lpSolver';
import { Calculator, Variable, FunctionSquare, Scaling } from 'lucide-react';

interface ExplanationPanelProps {
  result: OptimizationResult;
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig };
  resources: Resources;
}

export function ExplanationPanel({ result, products, resources }: ExplanationPanelProps) {
  return (
    <div className="mt-8 space-y-4 print:break-before-page">
      <div className="flex items-center gap-2 mb-6 border-b pb-2">
        <Calculator className="h-5 w-5 text-muted-foreground" />
        <h3 className="text-xl font-display font-semibold">Operations Research Concepts Applied</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-muted/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Variable className="h-4 w-4 text-primary" />
              Decision Variables
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm font-mono space-y-1 text-muted-foreground">
            <div>x₁ = Number of Chairs ({result.quantities.chair})</div>
            <div>x₂ = Number of Tables ({result.quantities.table})</div>
            <div>x₃ = Number of Cupboards ({result.quantities.cupboard})</div>
            <div className="pt-2 text-xs italic">Variables must be non-negative integers (x₁, x₂, x₃ ≥ 0)</div>
          </CardContent>
        </Card>

        <Card className="bg-muted/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <FunctionSquare className="h-4 w-4 text-primary" />
              Objective Function
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm font-mono text-muted-foreground space-y-2">
            <div>Maximize Z = {products.chair.profit}x₁ + {products.table.profit}x₂ + {products.cupboard.profit}x₃</div>
            <div className="text-primary font-bold">
              Z* = ₹{result.totalProfit.toLocaleString('en-IN')}
            </div>
            <div className="text-xs font-sans">Our goal is to find values for x₁, x₂, x₃ that yield the highest possible Z.</div>
          </CardContent>
        </Card>

        <Card className="bg-muted/30 md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Scaling className="h-4 w-4 text-primary" />
              Resource Constraints & Binding Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3 font-mono text-muted-foreground">
              <div>
                <span className="font-sans font-medium text-foreground">Wood:</span><br/>
                {products.chair.wood}x₁ + {products.table.wood}x₂ + {products.cupboard.wood}x₃ ≤ {resources.wood}
              </div>
              <div>
                <span className="font-sans font-medium text-foreground">Labor:</span><br/>
                {products.chair.labor}x₁ + {products.table.labor}x₂ + {products.cupboard.labor}x₃ ≤ {resources.labor}
              </div>
              <div>
                <span className="font-sans font-medium text-foreground">Machine:</span><br/>
                {products.chair.machine}x₁ + {products.table.machine}x₂ + {products.cupboard.machine}x₃ ≤ {resources.machine}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="font-semibold block mb-1">Optimal Solution Verification:</span>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  The solver evaluated all possible integer combinations within the feasible region defined by the constraints above. The chosen point ({result.quantities.chair}, {result.quantities.table}, {result.quantities.cupboard}) represents the absolute maximum profit possible given current resources.
                </p>
              </div>
              
              <div>
                <span className="font-semibold block mb-1">Binding Constraints (Bottlenecks):</span>
                {result.bindingConstraints.length > 0 ? (
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    The <span className="font-bold text-destructive">{result.bindingConstraints.join(' and ')}</span> constraints are strictly binding (slack = 0). This means the factory has completely exhausted these resources. To increase profit further, management must acquire more of these specific resources.
                  </p>
                ) : (
                  <p className="text-muted-foreground text-xs">No constraints are strictly binding at 100%. This happens due to integer constraints where a partial unit cannot be built.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
