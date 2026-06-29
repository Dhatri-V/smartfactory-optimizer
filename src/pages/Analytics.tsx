import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";
import { TrendingUp, BarChart3, PieChart as PieIcon, Activity } from "lucide-react";
import { optimize } from "@/utils/lpSolver";

const DEFAULT_RESOURCES = { wood: 300, labor: 200, machine: 120 };
const DEFAULT_PRODUCTS = {
  chair:    { name: "Chair",    profit: 500,  wood: 4,  labor: 2, machine: 1 },
  table:    { name: "Table",    profit: 900,  wood: 7,  labor: 4, machine: 3 },
  cupboard: { name: "Cupboard", profit: 1500, wood: 12, labor: 7, machine: 5 },
};

const COLORS = ["#14B8A6", "#0EA5E9", "#8B5CF6", "#F59E0B"];

export default function Analytics() {
  const result = useMemo(
    () => optimize(DEFAULT_PRODUCTS.chair, DEFAULT_PRODUCTS.table, DEFAULT_PRODUCTS.cupboard, DEFAULT_RESOURCES),
    []
  );

  const { chair, table, cupboard } = result.quantities;
  const { wood, labor, machine } = result.resourceUsage;

  const profitData = [
    { name: "Chairs",    value: chair    * DEFAULT_PRODUCTS.chair.profit    },
    { name: "Tables",    value: table    * DEFAULT_PRODUCTS.table.profit    },
    { name: "Cupboards", value: cupboard * DEFAULT_PRODUCTS.cupboard.profit },
  ].filter(d => d.value > 0);

  const productionData = [
    { name: "Chair",    units: chair,    profit: chair * DEFAULT_PRODUCTS.chair.profit },
    { name: "Table",    units: table,    profit: table * DEFAULT_PRODUCTS.table.profit },
    { name: "Cupboard", units: cupboard, profit: cupboard * DEFAULT_PRODUCTS.cupboard.profit },
  ];

  const resourceData = [
    { resource: "Wood",    used: wood.used,    available: wood.available,    pct: +wood.utilization.toFixed(1) },
    { resource: "Labor",   used: labor.used,   available: labor.available,   pct: +labor.utilization.toFixed(1) },
    { resource: "Machine", used: machine.used, available: machine.available, pct: +machine.utilization.toFixed(1) },
  ];

  const radarData = [
    { metric: "Profit/Unit",    Chair: 500,  Table: 900,  Cupboard: 1500 },
    { metric: "Wood/Unit",      Chair: 4,    Table: 7,    Cupboard: 12   },
    { metric: "Labor/Unit",     Chair: 2,    Table: 4,    Cupboard: 7    },
    { metric: "Machine/Unit",   Chair: 1,    Table: 3,    Cupboard: 5    },
  ];

  const kpis = [
    { label: "Total Profit",         value: `₹${result.totalProfit.toLocaleString("en-IN")}`, icon: TrendingUp, color: "text-teal-500",   bg: "bg-teal-500/10"   },
    { label: "Avg Resource Util.",   value: `${(( wood.utilization + labor.utilization + machine.utilization ) / 3).toFixed(1)}%`,  icon: Activity,   color: "text-blue-500",   bg: "bg-blue-500/10"   },
    { label: "Total Units",          value: `${chair + table + cupboard}`,  icon: BarChart3,  color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Binding Constraints",  value: result.bindingConstraints.length > 0 ? result.bindingConstraints.join(", ") : "None", icon: PieIcon,    color: "text-amber-500",  bg: "bg-amber-500/10"  },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <div className="container max-w-screen-xl mx-auto px-4 py-8 space-y-6 pb-20">

        <div>
          <h1 className="text-3xl font-display font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Default scenario analysis — open the Dashboard to run a custom optimization.
          </p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(k => (
            <Card key={k.label}>
              <CardContent className="p-5 flex items-center gap-3">
                <div className={`p-2.5 rounded-full ${k.bg}`}>
                  <k.icon className={`h-5 w-5 ${k.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                  <p className="text-lg font-bold font-display">{k.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Production quantities bar */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" /> Production Quantities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={productionData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: number) => [v, "Units"]} />
                  <Bar dataKey="units" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Profit distribution pie */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <PieIcon className="h-4 w-4 text-primary" /> Profit Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={profitData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {profitData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Resource utilization */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" /> Resource Utilization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={resourceData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="resource" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="used"      name="Used"      fill="#14B8A6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="available" name="Available" fill="#334155" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Profit per product bar */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" /> Profit Breakdown by Product
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={productionData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, "Profit"]} />
                  <Bar dataKey="profit" name="Profit (₹)" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Resource utilization % summary */}
        <div className="grid grid-cols-3 gap-4">
          {resourceData.map(r => (
            <Card key={r.resource}>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{r.resource} Utilization</p>
                <p className="text-2xl font-bold font-display mb-2">{r.pct}%</p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${r.pct}%`,
                      background: r.pct >= 95 ? "#f59e0b" : "#14B8A6"
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{r.used} / {r.available} units used</p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}
