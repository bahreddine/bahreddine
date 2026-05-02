import type { Enterprise, Kpis } from "../data/mock";

export type FlatCabinet = {
  enterpriseId: string;
  enterpriseName: string;
  cabinetId: string;
  cabinetName: string;
  kpis: Kpis;
};

// 1) Flatten (entreprise -> cabinets)
export function flattenCabinets(enterprises: Enterprise[]): FlatCabinet[] {
  return enterprises.flatMap((e) =>
    e.cabinets.map((c) => ({
      enterpriseId: e.id,
      enterpriseName: e.name,
      cabinetId: c.id,
      cabinetName: c.name,
      kpis: c.kpis,
    }))
  );
}

// 2) Somme globale de KPIs
export function sumAllKpis(enterprises: Enterprise[]): Kpis {
  return flattenCabinets(enterprises).reduce(
    (acc, x) => ({
      notifications: acc.notifications + x.kpis.notifications,
      transATraiter: acc.transATraiter + x.kpis.transATraiter,
      aJustifier: acc.aJustifier + x.kpis.aJustifier,
      demandes: acc.demandes + x.kpis.demandes,
      factFournisseurs: acc.factFournisseurs + x.kpis.factFournisseurs,
      factClients: acc.factClients + x.kpis.factClients,
    }),
    {
      notifications: 0,
      transATraiter: 0,
      aJustifier: 0,
      demandes: 0,
      factFournisseurs: 0,
      factClients: 0,
    }
  );
}

// 3) Score “risque” (suggestion)
// Pondérations simples : priorise À traiter & À justifier
export function riskScore(kpis: Kpis): number {
  return (
    kpis.transATraiter * 6 +
    kpis.aJustifier * 0.02 +
    kpis.notifications * 2 +
    kpis.demandes * 8 +
    kpis.factFournisseurs * 1 +
    kpis.factClients * 1
  );
}

// 4) Top N sociétés à risque
export function topRiskCabinets(enterprises: Enterprise[], topN = 5) {
  const all = flattenCabinets(enterprises).map((x) => ({
    ...x,
    score: Math.round(riskScore(x.kpis)),
  }));

  return all.sort((a, b) => b.score - a.score).slice(0, topN);
}

// 5) Série mensuelle mock: évolution À justifier (12 mois)
// - stable (dépend d'une seed fixe), sans libs externes
export function buildMonthlyJustifierSeries(totalJustifier: number, months = 12) {
  const labels = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];

  // petite variation stable autour du total (ex: +/−12%)
  const base = Math.max(1, totalJustifier);

  const series = Array.from({ length: months }).map((_, i) => {
    // pseudo-random stable
    const t = (i + 1) * 9871;
    const noise = ((Math.sin(t) + 1) / 2) * 0.24 - 0.12; // -12% à +12%
    const value = Math.round(base * (0.75 + i * 0.02) * (1 + noise)); // tendance légère + bruit
    return {
      month: labels[i % 12],
      aJustifier: Math.max(0, value),
    };
  });

  return series;
}