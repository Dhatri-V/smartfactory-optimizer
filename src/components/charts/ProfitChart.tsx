import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { OptimizationResult, ProductConfig } from '@/utils/lpSolver';

interface ProfitChartProps {
  result: OptimizationResult;
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig };
}

export function ProfitChart({ result, products }: ProfitChartProps) {
  const data = [
    { name: 'Chairs', value: result.quantities.chair * products.chair.profit },
    { name: 'Tables', value: result.quantities.table * products.table.profit },
    { name: 'Cupboards', value: result.quantities.cupboard * products.cupboard.profit },
  ].filter(item => item.value > 0);

  // Using CSS variables for colors via Tailwind
  const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'];

  if (data.length === 0) {
    return <div className="h-full w-full flex items-center justify-center text-muted-foreground">No profit generated</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Profit']}
          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
          itemStyle={{ color: 'hsl(var(--foreground))' }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
