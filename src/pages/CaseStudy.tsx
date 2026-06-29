import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Target, AlertCircle, CheckCircle2, Factory, TrendingUp, Cpu, Users, Brain } from "lucide-react";

export default function CaseStudy() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="container max-w-screen-xl mx-auto px-4 py-8 space-y-8 pb-20">
        <div className="space-y-2">
          <h1 className="text-3xl font-display font-bold">Case Study: ABC Furniture Pvt Ltd</h1>
          <p className="text-muted-foreground text-lg">Applying Linear Programming to real-world manufacturing constraints.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" /> Company Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              ABC Furniture Pvt Ltd is a medium-scale manufacturer specializing in wooden furniture. They have 3 primary product lines: Chairs, Tables, and Cupboards. Every day, the floor manager faces a production planning challenge: deciding exactly how many of each item to produce to maximize total profit while dealing with limited daily resources.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> Objective
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Maximize daily profit (Z) while not exceeding the available limits for Wood, Labor hours, and Machine time.
            </CardContent>
          </Card>
        </div>

        <Card className="bg-destructive/5 border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" /> Existing Challenges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Users className="h-5 w-5 shrink-0 mt-0.5" />
                <span><strong>Manual planning errors:</strong> Managers guess production quantities based on intuition.</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Factory className="h-5 w-5 shrink-0 mt-0.5" />
                <span><strong>Resource bottlenecks:</strong> Often running out of wood or labor mid-day.</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Cpu className="h-5 w-5 shrink-0 mt-0.5" />
                <span><strong>No data-driven decisions:</strong> Cannot adapt quickly when raw material availability changes.</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <TrendingUp className="h-5 w-5 shrink-0 mt-0.5" />
                <span><strong>Lost profit opportunities:</strong> Suboptimal mixes leave money on the table.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Available Resources (Daily)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium">Wood</span>
                  <span className="font-mono">300 kg</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium">Labor</span>
                  <span className="font-mono">200 hrs</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Machine Time</span>
                  <span className="font-mono">120 hrs</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Products Manufactured</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left pb-2">Product</th>
                      <th className="text-right pb-2">Profit/Unit</th>
                      <th className="text-right pb-2">Wood</th>
                      <th className="text-right pb-2">Labor</th>
                      <th className="text-right pb-2">Machine</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="py-2 font-medium">Chair</td>
                      <td className="text-right py-2 text-primary font-bold">₹500</td>
                      <td className="text-right py-2">4 kg</td>
                      <td className="text-right py-2">2 hr</td>
                      <td className="text-right py-2">1 hr</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Table</td>
                      <td className="text-right py-2 text-primary font-bold">₹900</td>
                      <td className="text-right py-2">7 kg</td>
                      <td className="text-right py-2">4 hr</td>
                      <td className="text-right py-2">3 hr</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Cupboard</td>
                      <td className="text-right py-2 text-primary font-bold">₹1500</td>
                      <td className="text-right py-2">12 kg</td>
                      <td className="text-right py-2">7 hr</td>
                      <td className="text-right py-2">5 hr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <Brain className="h-5 w-5" /> Why Operations Research?
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Operations Research (specifically Linear Programming) replaces guesswork with mathematical certainty. LP provides mathematically provable optimal solutions. It guarantees that the suggested production mix will yield the absolute highest profit possible under the given constraints.
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" /> Expected Business Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background p-3 rounded-lg border text-center">
                  <div className="text-xl font-bold text-primary mb-1">15-25%</div>
                  <div className="text-xs text-muted-foreground">Profit Increase</div>
                </div>
                <div className="bg-background p-3 rounded-lg border text-center">
                  <div className="text-xl font-bold text-primary mb-1">90%+</div>
                  <div className="text-xs text-muted-foreground">Resource Utilization</div>
                </div>
                <div className="bg-background p-3 rounded-lg border text-center">
                  <div className="text-xl font-bold text-primary mb-1">Zero</div>
                  <div className="text-xs text-muted-foreground">Planning Errors</div>
                </div>
                <div className="bg-background p-3 rounded-lg border text-center">
                  <div className="text-xl font-bold text-primary mb-1">100%</div>
                  <div className="text-xs text-muted-foreground">Data-Driven</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
