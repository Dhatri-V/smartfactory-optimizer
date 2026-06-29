import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";

import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Landing from "@/pages/Landing";
import CaseStudy from "@/pages/CaseStudy";
import Algorithm from "@/pages/Algorithm";
import ORConcepts from "@/pages/ORConcepts";
import FutureScope from "@/pages/FutureScope";
import About from "@/pages/About";
import Analytics from "@/pages/Analytics";

const queryClient = new QueryClient();

const pageVariants = {
  initial: { opacity: 0, x: 14 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -14 },
};

function AnimatedRouter() {
  const [location] = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.18, ease: "easeInOut" }}
        className="h-full"
      >
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/case-study" component={CaseStudy} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/algorithm" component={Algorithm} />
          <Route path="/or-concepts" component={ORConcepts} />
          <Route path="/future-scope" component={FutureScope} />
          <Route path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="flex h-[100dvh] w-full overflow-hidden bg-background">
            <Sidebar />
            <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden">
              <main className="flex-1 min-h-0 overflow-hidden">
                <AnimatedRouter />
              </main>
              <Footer />
            </div>
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
