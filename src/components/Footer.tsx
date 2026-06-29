import { Factory } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border mt-auto bg-muted/20 pb-6 pt-8 no-print">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-sm">
          <div className="flex items-center gap-2">
            <Factory className="h-5 w-5 text-primary" />
            <span className="font-display font-bold">SmartFactory Optimizer</span>
          </div>
          
          <div className="text-center text-muted-foreground flex flex-col md:flex-row items-center justify-center gap-2">
            <span>Project Title</span>
            <span className="hidden md:inline">•</span>
            <span>Student Name</span>
            <span className="hidden md:inline">•</span>
            <span>Operations Research</span>
          </div>
          
          <div className="text-right text-muted-foreground">
            © 2026 SmartFactory Optimizer. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
