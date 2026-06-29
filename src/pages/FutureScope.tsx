import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Link as LinkIcon, Package, Truck, Factory, Cloud, Cpu } from "lucide-react";

export default function FutureScope() {
  const features = [
    {
      title: "AI Demand Forecasting",
      icon: Brain,
      desc: "ML models predict daily demand, auto-adjusting resource targets."
    },
    {
      title: "ERP Integration",
      icon: LinkIcon,
      desc: "Connect to SAP/Oracle ERP for real-time resource inventory data."
    },
    {
      title: "Inventory Prediction",
      icon: Package,
      desc: "Smart reorder suggestions based on optimal production quantities."
    },
    {
      title: "Supplier Optimization",
      icon: Truck,
      desc: "Optimize raw material procurement from multiple suppliers."
    },
    {
      title: "Multi-Factory Optimization",
      icon: Factory,
      desc: "Coordinate production across multiple plants simultaneously."
    },
    {
      title: "Cloud Deployment",
      icon: Cloud,
      desc: "Deploy on AWS/Azure with multi-tenant support for enterprise clients."
    },
    {
      title: "Machine Learning Integration",
      icon: Cpu,
      desc: "Neural networks to handle non-linear profit/constraint relationships."
    }
  ];

  return (
    <div className="h-full overflow-y-auto"><div className="container max-w-screen-xl mx-auto px-4 py-8 space-y-8 pb-20">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-display font-bold">Future Scope</h1>
        <p className="text-muted-foreground text-lg">Planned enhancements for the SmartFactory platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <Card key={idx} className="bg-card">
            <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-2 text-base">
                <feature.icon className="h-5 w-5 text-primary" />
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">
                {feature.desc}
              </p>
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                Planned
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div></div>
  );
}
