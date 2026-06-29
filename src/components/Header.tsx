import { Factory, Moon, Sun, Dices, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onReset: () => void;
  onRandomize: () => void;
}

export function Header({ isDarkMode, toggleDarkMode, onReset, onRandomize }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center px-4">
        <div className="flex items-center gap-2 mr-4">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Factory className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight">SmartFactory Optimizer</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Linear Programming for Manufacturing Profit Maximization</p>
          </div>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="outline" size="sm" onClick={onRandomize} data-testid="button-randomize">
            <Dices className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Random Scenario</span>
          </Button>
          <Button variant="outline" size="sm" onClick={onReset} data-testid="button-reset">
            <RotateCcw className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Reset Defaults</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleDarkMode} data-testid="button-dark-mode">
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
