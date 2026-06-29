import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface ResourceCardProps {
  title: string;
  icon: typeof LucideIcon;
  value: number;
  unit: string;
  onChange: (value: number) => void;
  colorClass?: string;
}

export function ResourceCard({ title, icon: Icon, value, unit, onChange, colorClass = "text-primary" }: ResourceCardProps) {
  return (
    <Card className="border-border/50 shadow-sm transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{title}</CardTitle>
        <div className={`p-2 rounded-md bg-muted ${colorClass}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor={`resource-${title}`} className="sr-only">{title} Availability</Label>
          <div className="relative">
            <Input 
              id={`resource-${title}`}
              type="number" 
              min="0"
              value={value} 
              onChange={(e) => onChange(Number(e.target.value) || 0)}
              className="text-2xl font-mono pr-12 font-semibold h-12"
              data-testid={`input-resource-${title.toLowerCase()}`}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground text-sm font-medium">
              {unit}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
