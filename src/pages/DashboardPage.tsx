import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { enterprises } from "../data/mock";
import { Card } from "../ui/Card";
import { StatCard } from "../components/dashboard/StatCard";
import {
  buildMonthlyJustifierSeries,
  sumAllKpis,
  topRiskCabinets,
} from "../utils/dashboard";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export function DashboardPage() {
  const nav = useNavigate();

  const totals = useMemo(() => sumAllKpis(enterprises), []);
  const monthSeries = useMemo(
    () => buildMonthlyJustifierSeries(totals.aJustifier, 12),
    [totals.aJustifier]
  );
  const top5 = useMemo(() => topRiskCabinets(enterprises, 5), []);
  
const barData = useMemo(() => {
  return top5.map((x) => ({
    name: x.cabinetName,
    value: x.kpis.transATraiter,
    enterpriseId: x.enterpriseId,
    cabinetId: x.cabinetId,
  }));
}, [top5]);


  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Accueil</h1>
        <p className="text-sm text-slate-600">
          Vue d’ensemble — KPI globaux, évolution et sociétés à risque.
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Notifications" value={totals.notifications} color="#1C5A92" />
        <StatCard label="À traiter" value={totals.transATraiter} color="#E9682F" />
        <StatCard label="À justifier" value={totals.aJustifier} color="#0f172a" />
        <StatCard label="Demandes" value={totals.demandes} color="#6C2680" />
      </div>

      {/* Graph + Top risk */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Graph */}
        <Card>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Évolution “À justifier” (mois)
              </h2>
              <span className="text-xs text-slate-500">Mock série</span>
            </div>

            <div className="mt-4 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthSeries} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="aJustifier"
                    stroke="#289295"
                    strokeWidth={3}
                    dot={{ r: 2 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Astuce: quand tu auras des vraies dates, on remplacera la série mock par les valeurs réelles.
            </div>
          </div>
        </Card>

        {/* Top 5 risk */}
        <Card>
          <div className="p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Top 5 sociétés à risque
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Basé sur un score (À traiter + À justifier + demandes + volumes).
            </p>

            <div className="mt-4 space-y-3">
              {top5.map((x, i) => (
                <button
                  key={x.cabinetId}
                  onClick={() => nav(`/e/${x.enterpriseId}/c/${x.cabinetId}`)}
                  className="w-full text-left rounded-xl border border-slate-200 bg-white hover:bg-[#1C5A92]/5 transition px-4 py-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-slate-900">
                      {i + 1}. {x.cabinetName}
                    </div>
                    <span className="rounded-full bg-[#CF2B6E]/12 px-3 py-1 text-xs font-semibold text-[#CF2B6E]">
                      Score {x.score}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-[#E9682F]/10 px-2 py-0.5 font-semibold text-[#E9682F]">
                      À traiter {x.kpis.transATraiter}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      À justifier {x.kpis.aJustifier}
                    </span>
                    <span className="rounded-full bg-[#1C5A92]/10 px-2 py-0.5 font-semibold text-[#1C5A92]">
                      Notifs {x.kpis.notifications}
                    </span>
                    <span className="rounded-full bg-[#6C2680]/10 px-2 py-0.5 font-semibold text-[#6C2680]">
                      Demandes {x.kpis.demandes}
                    </span>
                  </div>

                  <div className="mt-2 text-xs text-slate-500">
                    {x.enterpriseName}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
        
        
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
         <Card>
            <div className="p-5">
                <h2 className="text-lg font-semibold text-slate-900">
                Top 5 – À traiter
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                Comparaison visuelle du volume “À traiter”.
                </p>

                <div className="mt-4 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                    data={barData}
                    layout="vertical"
                    margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
                    >
                    <CartesianGrid strokeDasharray="3 3" />

                    {/* IMPORTANT en vertical: XAxis doit être "number" et YAxis "category" */}
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />

                    <Tooltip />

                    <Bar
                        dataKey="value"
                        fill="#E9682F"
                        radius={[8, 8, 8, 8]}
                    />
                    </BarChart>
                </ResponsiveContainer>
                </div>
            </div>
        </Card>
        {/* Optional: mini panel */}
        <Card>
          <div className="p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Raccourcis
            </h2>
            <div className="mt-4 space-y-3">
              <button
                onClick={() => nav("/entreprises")}
                className="w-full rounded-xl bg-[#289295] text-white px-4 py-2 text-sm font-semibold hover:opacity-95"
              >
                Voir Entreprises
              </button>
              <button
                className="w-full rounded-xl bg-gradient-to-r from-[#E9682F] via-[#CF2B6E] to-[#6C2680] text-white px-4 py-2 text-sm font-semibold hover:opacity-95"
              >
                + Créer (mock)
              </button>
            </div>
          </div>
        </Card>
    </div>
 
</div>
  );
}