import { useState, useEffect } from 'react';
import { OptimizationResult, ProductConfig, Resources } from '@/utils/lpSolver';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Printer, CheckCircle2, TrendingUp, Package, Box, Layers, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

import { ProfitChart } from './charts/ProfitChart';
import { ResourceChart } from './charts/ResourceChart';
import { ProductionChart } from './charts/ProductionChart';

interface ResultsSectionProps {
  result: OptimizationResult;
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig };
  resources: Resources;
}

export function ResultsSection({ result, products, resources }: ResultsSectionProps) {
  const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN')}`;

  const renderProgress = (used: number, available: number, utilization: number) => {
    let colorClass = "bg-primary";
    if (utilization >= 100) colorClass = "bg-destructive";
    else if (utilization >= 80) colorClass = "bg-amber-500";

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-mono">{used.toLocaleString()} / {available.toLocaleString()}</span>
          <span className="font-bold">{utilization.toFixed(1)}%</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <div className={`h-full ${colorClass} transition-all duration-1000 ease-out`} style={{ width: `${Math.min(utilization, 100)}%` }} />
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 print:space-y-4"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4 mt-8">
        <div>
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            Optimization Complete
          </h2>
          <p className="text-muted-foreground">Optimal production plan found using Linear Programming.</p>
        </div>
        <Button variant="outline" className="no-print" onClick={() => window.print()} data-testid="button-export-pdf">
          <Printer className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Maximum Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-display font-bold text-primary" data-testid="text-max-profit">
              {formatCurrency(result.totalProfit)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Package className="h-4 w-4" />
              Chairs to Produce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold">{result.quantities.chair}</div>
            <p className="text-xs text-muted-foreground mt-1">Units</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Box className="h-4 w-4" />
              Tables to Produce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold">{result.quantities.table}</div>
            <p className="text-xs text-muted-foreground mt-1">Units</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Cupboards to Produce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono font-bold">{result.quantities.cupboard}</div>
            <p className="text-xs text-muted-foreground mt-1">Units</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resource Utilization</CardTitle>
            <CardDescription>Percentage of available resources used in the optimal plan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-medium flex items-center gap-2">
                  Wood
                  {result.bindingConstraints.includes('Wood') && <span className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-sm font-bold uppercase">Binding</span>}
                </span>
                <span className="text-sm text-muted-foreground">Available: {resources.wood} kg</span>
              </div>
              {renderProgress(result.resourceUsage.wood.used, result.resourceUsage.wood.available, result.resourceUsage.wood.utilization)}
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-medium flex items-center gap-2">
                  Labor
                  {result.bindingConstraints.includes('Labor') && <span className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-sm font-bold uppercase">Binding</span>}
                </span>
                <span className="text-sm text-muted-foreground">Available: {resources.labor} hrs</span>
              </div>
              {renderProgress(result.resourceUsage.labor.used, result.resourceUsage.labor.available, result.resourceUsage.labor.utilization)}
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="font-medium flex items-center gap-2">
                  Machine Time
                  {result.bindingConstraints.includes('Machine') && <span className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-sm font-bold uppercase">Binding</span>}
                </span>
                <span className="text-sm text-muted-foreground">Available: {resources.machine} hrs</span>
              </div>
              {renderProgress(result.resourceUsage.machine.used, result.resourceUsage.machine.available, result.resourceUsage.machine.utilization)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unused Resources</CardTitle>
            <CardDescription>Slack variables (leftovers)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="font-medium">Wood</span>
                <span className="font-mono font-bold text-lg">{result.slackVariables.wood} <span className="text-sm font-normal text-muted-foreground">kg</span></span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="font-medium">Labor</span>
                <span className="font-mono font-bold text-lg">{result.slackVariables.labor} <span className="text-sm font-normal text-muted-foreground">hrs</span></span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="font-medium">Machine</span>
                <span className="font-mono font-bold text-lg">{result.slackVariables.machine} <span className="text-sm font-normal text-muted-foreground">hrs</span></span>
              </div>
              
              {result.bindingConstraints.length > 0 && (
                <div className="mt-4 p-3 bg-destructive/5 border border-destructive/20 rounded-lg flex gap-3 text-sm">
                  <AlertCircle className="h-5 w-5 text-destructive shrink-0" />
                  <div>
                    <span className="font-semibold text-destructive">Bottleneck identified:</span><br/>
                    More {result.bindingConstraints.join(' and ')} would increase profit further.
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 print:break-inside-avoid">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Profit Distribution</CardTitle>
            <CardDescription>Revenue contribution by product</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ProfitChart result={result} products={products} />
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Production Breakdown</CardTitle>
            <CardDescription>Optimal quantities vs Resource Consumption</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ProductionChart result={result} products={products} />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
