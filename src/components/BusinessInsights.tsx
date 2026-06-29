import { OptimizationResult, ProductConfig } from '@/utils/lpSolver';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, AlertTriangle, TrendingUp, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface BusinessInsightsProps {
  result: OptimizationResult;
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig };
}

export function BusinessInsights({ result, products }: BusinessInsightsProps) {
  if (!result || !result.isOptimal) return null;

  // Find bottleneck
  const bottlenecks = result.bindingConstraints;
  const bottleneckText = bottlenecks.length > 0 
    ? bottlenecks.join(' and ') 
    : 'No strict bottlenecks';

  // Find most profitable
  const profits = [
    { name: products.chair.name, profit: products.chair.profit },
    { name: products.table.name, profit: products.table.profit },
    { name: products.cupboard.name, profit: products.cupboard.profit }
  ];
  const mostProfitable = profits.reduce((prev, current) => (prev.profit > current.profit) ? prev : current);

  // Find highest utilization
  const utils = [
    { name: 'Wood', util: result.resourceUsage.wood.utilization },
    { name: 'Labor', util: result.resourceUsage.labor.utilization },
    { name: 'Machine', util: result.resourceUsage.machine.utilization }
  ];
  const highestUtil = utils.reduce((prev, current) => (prev.util > current.util) ? prev : current);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="mt-8 space-y-4 print:break-inside-avoid">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-6 w-6 text-amber-500" />
        <h3 className="text-xl font-display font-semibold">AI Business Insights</h3>
      </div>
      
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {bottlenecks.length > 0 && (
          <motion.div variants={item}>
            <Card className="h-full bg-destructive/5 border-destructive/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                  Bottleneck Resource
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                Your <strong>{bottleneckText}</strong> is fully utilized. Increasing it by 10% could unlock additional profit.
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div variants={item}>
          <Card className="h-full bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2 text-primary">
                <TrendingUp className="h-4 w-4" />
                Most Profitable Product
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <strong>{mostProfitable.name}</strong> generates the highest profit at ₹{mostProfitable.profit}/unit.
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-blue-500" />
                Highest Utilization
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <strong>{highestUtil.name}</strong> is at {highestUtil.util.toFixed(1)}% utilization — operating at near-full capacity.
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="md:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Target className="h-4 w-4 text-purple-500" />
                Managerial Suggestion
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Consider investing in additional {bottlenecks.length > 0 ? bottlenecks.join(' and ') : 'resources'} to increase daily profit. {highestUtil.util > 90 ? `Since ${highestUtil.name} is highly utilized, focus on efficiency improvements there.` : ''}
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>
    </div>
  );
}
