import { Link, useLocation } from "wouter";
import { House, BookOpen, LayoutDashboard, BarChart3, Brain, GitBranch, Rocket, Info, Factory, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", href: "/", icon: House },
  { name: "Case Study", href: "/case-study", icon: BookOpen },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "OR Concepts", href: "/or-concepts", icon: Brain },
  { name: "Algorithm", href: "/algorithm", icon: GitBranch },
  { name: "Future Scope", href: "/future-scope", icon: Rocket },
  { name: "About Project", href: "/about", icon: Info },
];

export function Sidebar() {
  const [location] = useLocation();

  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <div className="flex flex-col h-full w-60 bg-slate-900 text-slate-100 shrink-0 border-r border-slate-800">
      {/* Brand */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity">
          <Factory className="h-5 w-5 text-teal-400" />
          <span className="font-display font-bold text-base">SmartFactory</span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDarkMode}
          className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"
          data-testid="button-dark-mode-sidebar"
        >
          <Sun className="h-4 w-4 hidden dark:block" />
          <Moon className="h-4 w-4 block dark:hidden" />
        </Button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-teal-500/15 text-teal-400 border border-teal-500/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100 border border-transparent"
              )}
              data-testid={`nav-${item.name.toLowerCase().replace(" ", "-")}`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.name}
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 text-[11px] text-slate-600 text-center border-t border-slate-800">
        Operations Research Mini Project © 2026
      </div>
    </div>
  );
}
