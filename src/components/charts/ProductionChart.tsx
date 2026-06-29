import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { OptimizationResult, ProductConfig } from '@/utils/lpSolver';

interface ProductionChartProps {
  result: OptimizationResult;
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig };
}

export function ProductionChart({ result, products }: ProductionChartProps) {
  const data = [
    {
      name: 'Chairs',
      Units: result.quantities.chair,
      'Profit (₹)': products.chair.profit,
    },
    {
      name: 'Tables',
      Units: result.quantities.table,
      'Profit (₹)': products.table.profit,
    },
    {
      name: 'Cupboards',
      Units: result.quantities.cupboard,
      'Profit (₹)': products.cupboard.profit,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{fill: 'hsl(var(--foreground))'}} />
        <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" tick={{fill: 'hsl(var(--foreground))'}} />
        <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" tick={{fill: 'hsl(var(--foreground))'}} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
        />
        <Legend />
        <Bar yAxisId="left" dataKey="Units" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
        <Bar yAxisId="right" dataKey="Profit (₹)" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
