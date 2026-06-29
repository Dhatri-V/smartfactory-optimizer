import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { OptimizationResult } from '@/utils/lpSolver';

// NOTE: This chart component is created but not explicitly used in the ResultsSection to save space,
// as the progress bars in ResultsSection serve the same purpose more effectively for the dashboard layout.
// Leaving it here as part of the requested file structure.

export function ResourceChart({ result }: { result: OptimizationResult }) {
  const data = [
    {
      name: 'Wood (kg)',
      Used: result.resourceUsage.wood.used,
      Available: result.resourceUsage.wood.available,
    },
    {
      name: 'Labor (hrs)',
      Used: result.resourceUsage.labor.used,
      Available: result.resourceUsage.labor.available,
    },
    {
      name: 'Machine (hrs)',
      Used: result.resourceUsage.machine.used,
      Available: result.resourceUsage.machine.available,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
        <YAxis stroke="hsl(var(--muted-foreground))" />
        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
        <Legend />
        <Bar dataKey="Used" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Available" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
