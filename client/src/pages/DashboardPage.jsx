import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "../components/ChartCard";
import { StatCard } from "../components/StatCard";
import { apiGet } from "../lib/api";

const barColor = "#C74634";
const piePalette = ["#C74634", "#172033", "#E58F82", "#F3C3BA", "#7C879D"];

export function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      setError("");

      try {
        const payload = await apiGet("/dashboard");
        if (!ignore) {
          setDashboard(payload.dashboard);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(requestError.message);
        }
      }
    }

    loadDashboard();
    return () => {
      ignore = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-8 text-sm text-slate-500 shadow-panel">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-panel">
        <p className="text-xs uppercase tracking-[0.3em] text-oracle-red">
          Live Dashboard
        </p>
        <h2 className="mt-3 text-3xl font-bold text-oracle-slate">
          Usage patterns across the pitch library.
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Product and pain-point trends are recalculated from Oracle DB on every
          load.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <StatCard
            label="Total Pitches"
            value={dashboard.totalPitches}
            hint="All generated pitches saved in the library"
          />
          <StatCard
            label="Top Product"
            value={dashboard.topProduct?.name || "N/A"}
            hint={`${dashboard.topProduct?.count || 0} recommendations`}
          />
          <StatCard
            label="Top Pain Point"
            value={dashboard.topPainPoint?.name || "N/A"}
            hint={`${dashboard.topPainPoint?.count || 0} pitch requests`}
          />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard
          title="Most Recommended OCI Products"
          subtitle="Count of product recommendations across all saved pitches"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dashboard.productStats}>
              <XAxis
                dataKey="name"
                tick={{ fill: "#5D6678", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "#5D6678", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />
              <Bar dataKey="count" fill={barColor} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard
          title="Most Common Customer Pain Points"
          subtitle="What customers ask sales teams to solve most often"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dashboard.painPointStats}
                dataKey="count"
                nameKey="name"
                innerRadius={70}
                outerRadius={115}
                paddingAngle={3}
              >
                {dashboard.painPointStats.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={piePalette[index % piePalette.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
