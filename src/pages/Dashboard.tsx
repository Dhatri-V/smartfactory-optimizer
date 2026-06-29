import { useState, useEffect } from 'react';
import { ResourceCard } from '@/components/ResourceCard';
import { ProductCard } from '@/components/ProductCard';
import { ResultsSection } from '@/components/ResultsSection';
import { ExplanationPanel } from '@/components/ExplanationPanel';
import { BusinessInsights } from '@/components/BusinessInsights';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { optimize, OptimizationResult, ProductConfig, Resources } from '@/utils/lpSolver';
import { generateRandomScenario } from '@/utils/randomScenario';
import { Cpu, Trees, Users, Settings2, Play, Loader2, TrendingUp, Gauge, Package, Award, RotateCcw, Dices } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

// Updated defaults that generate a balanced product mix
const DEFAULT_RESOURCES: Resources = { wood: 300, labor: 200, machine: 120 };
const DEFAULT_PRODUCTS = {
  chair: { name: 'Chair', profit: 500, wood: 4, labor: 2, machine: 1 },
  table: { name: 'Table', profit: 900, wood: 7, labor: 4, machine: 3 },
  cupboard: { name: 'Cupboard', profit: 1500, wood: 12, labor: 7, machine: 5 }
};

export default function Dashboard() {
  const { toast } = useToast();
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);

  const [resources, setResources] = useState<Resources>(DEFAULT_RESOURCES);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);

  const handleReset = () => {
    setResources(DEFAULT_RESOURCES);
    setProducts(DEFAULT_PRODUCTS);
    setResult(null);
    toast({ title: "Reset Complete", description: "All values returned to default scenario." });
  };

  const handleRandomize = () => {
    const random = generateRandomScenario();
    setResources(random.resources);
    setProducts(random.products);
    setResult(null);
    toast({ title: "Scenario Generated", description: "Random constraints and profits applied." });
  };

  const handleOptimize = () => {
    setIsOptimizing(true);
    setResult(null);
    
    // Artificial delay for demo effect
    setTimeout(() => {
      const res = optimize(products.chair, products.table, products.cupboard, resources);
      setResult(res);
      setIsOptimizing(false);
      toast({
        title: "Optimization Complete",
        description: `Found optimal plan with ₹${res.totalProfit.toLocaleString('en-IN')} profit.`,
        variant: "default",
      });
    }, 1500);
  };

  // Compute KPI values
  const maxProfitStr = result ? `₹${result.totalProfit.toLocaleString('en-IN')}` : "—";
  const avgEfficiency = result 
    ? ((result.resourceUsage.wood.utilization + result.resourceUsage.labor.utilization + result.resourceUsage.machine.utilization) / 3).toFixed(1) + "%"
    : "—";
  const totalUnits = result 
    ? (result.quantities.chair + result.quantities.table + result.quantities.cupboard).toLocaleString()
    : "—";
  
  let mostProfitableProduct = "—";
  if (result) {
    const p = [
      { name: products.chair.name, profit: products.chair.profit },
      { name: products.table.name, profit: products.table.profit },
      { name: products.cupboard.name, profit: products.cupboard.profit }
    ].reduce((prev, current) => (prev.profit > current.profit) ? prev : current);
    mostProfitableProduct = p.name;
  }

  return (
    <div className="h-full overflow-y-auto"><div className="container max-w-screen-xl mx-auto px-4 py-8 space-y-8 pb-20">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b">
        <div>
          <h1 className="text-3xl font-display font-bold">Optimization Dashboard</h1>
          <p className="text-muted-foreground">Adjust constraints and run the solver</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRandomize} data-testid="button-randomize">
            <Dices className="mr-2 h-4 w-4" />
            Randomize
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset} data-testid="button-reset">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 no-print">
        <Card className="bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-teal-500/10 rounded-full">
              <TrendingUp className="h-6 w-6 text-teal-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Maximum Profit</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={maxProfitStr}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-2xl font-bold font-display"
                >
                  {maxProfitStr}
                </motion.p>
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-full">
              <Gauge className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Factory Efficiency</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={avgEfficiency}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-2xl font-bold font-display"
                >
                  {avgEfficiency}
                </motion.p>
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-full">
              <Package className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Units Produced</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={totalUnits}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-2xl font-bold font-display"
                >
                  {totalUnits}
                </motion.p>
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-full">
              <Award className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Most Profitable</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={mostProfitableProduct}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-2xl font-bold font-display"
                >
                  {mostProfitableProduct}
                </motion.p>
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Overview */}
      <section className="no-print">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-1 text-foreground">Scenario Configuration</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Configure the available factory resources and product requirements below. The Linear Programming solver will evaluate all feasible combinations to find the exact production quantities that maximize total profit without exceeding any resource constraints.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
        
        {/* Resources Column */}
        <div className="lg:col-span-4 space-y-4">
          <div>
            <h3 className="text-lg font-display font-semibold flex items-center gap-2 mb-4">
              <Settings2 className="h-5 w-5 text-muted-foreground" />
              Available Resources
            </h3>
          </div>
          <div className="space-y-3">
            <ResourceCard 
              title="Wood Inventory" 
              icon={Trees} 
              value={resources.wood} 
              unit="kg" 
              onChange={(v) => setResources({...resources, wood: v})} 
              colorClass="text-amber-600 bg-amber-600/10 dark:text-amber-500 dark:bg-amber-500/20"
            />
            <ResourceCard 
              title="Labor Hours" 
              icon={Users} 
              value={resources.labor} 
              unit="hrs" 
              onChange={(v) => setResources({...resources, labor: v})} 
              colorClass="text-blue-600 bg-blue-600/10 dark:text-blue-500 dark:bg-blue-500/20"
            />
            <ResourceCard 
              title="Machine Time" 
              icon={Settings2} 
              value={resources.machine} 
              unit="hrs" 
              onChange={(v) => setResources({...resources, machine: v})} 
              colorClass="text-purple-600 bg-purple-600/10 dark:text-purple-500 dark:bg-purple-500/20"
            />
          </div>
        </div>

        {/* Products Column */}
        <div className="lg:col-span-8 space-y-4">
          <div>
            <h3 className="text-lg font-display font-semibold flex items-center gap-2 mb-4">
              <Cpu className="h-5 w-5 text-muted-foreground" />
              Product Configurations
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ProductCard 
              product={products.chair} 
              onChange={(p) => setProducts({...products, chair: p})} 
            />
            <ProductCard 
              product={products.table} 
              onChange={(p) => setProducts({...products, table: p})} 
            />
            <ProductCard 
              product={products.cupboard} 
              onChange={(p) => setProducts({...products, cupboard: p})} 
            />
          </div>
        </div>
      </div>

      {/* Optimize Action */}
      <div className="flex justify-center pt-6 pb-4 no-print">
        <Button 
          size="lg" 
          className="w-full max-w-md h-16 text-lg font-display tracking-wide group relative overflow-hidden transition-all shadow-lg hover:shadow-primary/25"
          onClick={handleOptimize}
          disabled={isOptimizing}
          data-testid="button-optimize"
        >
          {isOptimizing ? (
            <>
              <Loader2 className="mr-3 h-6 w-6 animate-spin" />
              Running LP Solver...
            </>
          ) : (
            <>
              <Play className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
              Optimize Production Plan
            </>
          )}
        </Button>
      </div>

      {/* Results */}
      {result && (
        <>
          <div className="h-px bg-border/50 w-full my-8 no-print" />
          <ResultsSection result={result} products={products} resources={resources} />
          <ExplanationPanel result={result} products={products} resources={resources} />
          <BusinessInsights result={result} products={products} />
        </>
      )}

    </div></div>
  );
}
