import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ProductConfig } from '@/utils/lpSolver';

interface ProductCardProps {
  product: ProductConfig;
  onChange: (updated: ProductConfig) => void;
}

export function ProductCard({ product, onChange }: ProductCardProps) {
  const updateField = (field: keyof ProductConfig, value: number) => {
    onChange({ ...product, [field]: value });
  };

  return (
    <Card className="border-border/50 shadow-sm transition-all hover:shadow-md">
      <CardHeader className="bg-muted/30 pb-4 border-b border-border/40">
        <CardTitle className="flex justify-between items-center text-lg font-display">
          <span>{product.name}</span>
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full">
            <span className="text-xs font-bold uppercase">Profit</span>
            <div className="relative flex items-center">
              <span className="absolute left-1 text-sm font-bold">₹</span>
              <Input 
                type="number" 
                min="0"
                value={product.profit} 
                onChange={(e) => updateField('profit', Number(e.target.value) || 0)}
                className="w-20 h-7 text-sm font-mono font-bold pl-4 border-none bg-transparent focus-visible:ring-1 focus-visible:ring-primary/50 text-right p-0"
                data-testid={`input-profit-${product.name.toLowerCase()}`}
              />
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">Requirements per unit</div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Wood (kg)</Label>
            <Input 
              type="number" 
              min="0"
              value={product.wood} 
              onChange={(e) => updateField('wood', Number(e.target.value) || 0)}
              className="h-9 font-mono"
              data-testid={`input-req-wood-${product.name.toLowerCase()}`}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Labor (hr)</Label>
            <Input 
              type="number" 
              min="0"
              value={product.labor} 
              onChange={(e) => updateField('labor', Number(e.target.value) || 0)}
              className="h-9 font-mono"
              data-testid={`input-req-labor-${product.name.toLowerCase()}`}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Machine (hr)</Label>
            <Input 
              type="number" 
              min="0"
              value={product.machine} 
              onChange={(e) => updateField('machine', Number(e.target.value) || 0)}
              className="h-9 font-mono"
              data-testid={`input-req-machine-${product.name.toLowerCase()}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
