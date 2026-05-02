// src/data/mock.ts
import type { Enterprise } from "./types";

/* -------------------------------------------------------------------------- */
/*  A) Entreprises                                                             */
/* -------------------------------------------------------------------------- */

const rawEnterprises: Enterprise[] = [
  {
    id: "groupe-ebs",
    name: "GROUPE EBS",
    cabinets: [
      {
        id: "ebs-demat",
        name: "EBS DEMAT",
        kpis: {
          flux: 0,
          traite: 5,
          erreur: 25,
          demandes: 0,
          factFournisseurs: 19,
          factClients: 0,
        },
      },
      {
        id: "ebs-etude",
        name: "EBS ETUDE",
        kpis: {
          flux: 6,
          traite: 13,
          erreur: 30, // ✅ MODIF : 30 au lieu de 1174
          demandes: 2,
          factFournisseurs: 28,
          factClients: 4,
        },
      },
      {
        id: "ebs-expert",
        name: "EBS EXPERT",
        kpis: {
          flux: 0,
          traite: 13,
          erreur: 25,
          demandes: 1,
          factFournisseurs: 11,
          factClients: 3,
        },
      },
      {
        id: "ebs-finances",
        name: "EBS FINANCES",
        kpis: {
          flux: 0,
          traite: 6,
          erreur: 25,
          demandes: 0,
          factFournisseurs: 43,
          factClients: 2,
        },
      },
      {
        id: "ebs-it",
        name: "EBS IT SERVICES",
        kpis: {
          flux: 2,
          traite: 4,
          erreur: 98,
          demandes: 0,
          factFournisseurs: 7,
          factClients: 5,
        },
      },
    ],
  },

  {
    id: "horizon-cloud",
    name: "HORIZON CLOUD",
    cabinets: [
      {
        id: "horizon-paris",
        name: "HORIZON PARIS",
        kpis: {
          flux: 0,
          traite: 8,
          erreur: 25,
          demandes: 0,
          factFournisseurs: 3,
          factClients: 1,
        },
      },
      {
        id: "horizon-idf",
        name: "HORIZON IDF",
        kpis: {
          flux: 1,
          traite: 4,
          erreur: 25,
          demandes: 1,
          factFournisseurs: 6,
          factClients: 0,
        },
      },
    ],
  },

  {
    id: "nova-partners",
    name: "NOVA PARTNERS",
    cabinets: [
      {
        id: "nova-lyon",
        name: "NOVA LYON",
        kpis: { flux: 4, traite: 12, erreur: 18, demandes: 3, factFournisseurs: 22, factClients: 8 },
      },
      {
        id: "nova-marseille",
        name: "NOVA MARSEILLE",
        kpis: { flux: 2, traite: 9, erreur: 10, demandes: 0, factFournisseurs: 15, factClients: 4 },
      },
    ],
  },

  {
    id: "atlas-conseil",
    name: "ATLAS CONSEIL",
    cabinets: [
      {
        id: "atlas-paris",
        name: "ATLAS PARIS",
        kpis: { flux: 7, traite: 22, erreur: 25, demandes: 4, factFournisseurs: 34, factClients: 13 },
      },
      {
        id: "atlas-lille",
        name: "ATLAS LILLE",
        kpis: { flux: 1, traite: 6, erreur: 6, demandes: 1, factFournisseurs: 9, factClients: 2 },
      },
    ],
  },

  {
    id: "zenith-audit",
    name: "ZENITH AUDIT",
    cabinets: [
      {
        id: "zenith-paris",
        name: "ZENITH PARIS",
        kpis: { flux: 3, traite: 14, erreur: 16, demandes: 2, factFournisseurs: 18, factClients: 6 },
      },
      {
        id: "zenith-bordeaux",
        name: "ZENITH BORDEAUX",
        kpis: { flux: 0, traite: 5, erreur: 4, demandes: 0, factFournisseurs: 7, factClients: 1 },
      },
    ],
  },

  {
    id: "orion-finance",
    name: "ORION FINANCE",
    cabinets: [
      {
        id: "orion-paris",
        name: "ORION PARIS",
        kpis: { flux: 2, traite: 7, erreur: 5, demandes: 1, factFournisseurs: 9, factClients: 2 },
      },
    ],
  },

  {
    id: "kepler-conseil",
    name: "KEPLER CONSEIL",
    cabinets: [
      {
        id: "kepler-lyon",
        name: "KEPLER LYON",
        kpis: { flux: 1, traite: 2, erreur: 1, demandes: 0, factFournisseurs: 3, factClients: 1 },
      },
      {
        id: "kepler-grenoble",
        name: "KEPLER GRENOBLE",
        kpis: { flux: 2, traite: 4, erreur: 3, demandes: 1, factFournisseurs: 5, factClients: 2 },
      },
    ],
  },

  {
    id: "solaris-groupe",
    name: "SOLARIS GROUPE",
    cabinets: [
      {
        id: "solaris-nantes",
        name: "SOLARIS NANTES",
        kpis: { flux: 3, traite: 9, erreur: 8, demandes: 0, factFournisseurs: 12, factClients: 3 },
      },
    ],
  },

  {
    id: "meridian-experts",
    name: "MERIDIAN EXPERTS",
    cabinets: [
      {
        id: "meridian-toulouse",
        name: "MERIDIAN TOULOUSE",
        kpis: { flux: 2, traite: 5, erreur: 3, demandes: 1, factFournisseurs: 6, factClients: 2 },
      },
      {
        id: "meridian-montpellier",
        name: "MERIDIAN MONTPELLIER",
        kpis: { flux: 1, traite: 3, erreur: 1, demandes: 0, factFournisseurs: 4, factClients: 1 },
      },
    ],
  },

  {
    id: "aurora-cabinet",
    name: "AURORA CABINET",
    cabinets: [
      {
        id: "aurora-paris",
        name: "AURORA PARIS",
        kpis: { flux: 4, traite: 10, erreur: 12, demandes: 2, factFournisseurs: 16, factClients: 5 },
      },
    ],
  },

  {
    id: "vertex-consulting",
    name: "VERTEX CONSULTING",
    cabinets: [
      {
        id: "vertex-lille",
        name: "VERTEX LILLE",
        kpis: { flux: 1, traite: 3, erreur: 2, demandes: 0, factFournisseurs: 5, factClients: 1 },
      },
      {
        id: "vertex-rouen",
        name: "VERTEX ROUEN",
        kpis: { flux: 2, traite: 4, erreur: 2, demandes: 1, factFournisseurs: 6, factClients: 2 },
      },
    ],
  },

  {
    id: "polaris-compta",
    name: "POLARIS COMPTA",
    cabinets: [
      {
        id: "polaris-rennes",
        name: "POLARIS RENNES",
        kpis: { flux: 2, traite: 6, erreur: 3, demandes: 0, factFournisseurs: 7, factClients: 2 },
      },
    ],
  },

  {
    id: "equinox-partners",
    name: "EQUINOX PARTNERS",
    cabinets: [
      {
        id: "equinox-bordeaux",
        name: "EQUINOX BORDEAUX",
        kpis: { flux: 3, traite: 8, erreur: 4, demandes: 1, factFournisseurs: 10, factClients: 3 },
      },
    ],
  },

  {
    id: "azur-expertise",
    name: "AZUR EXPERTISE",
    cabinets: [
      {
        id: "azur-nice",
        name: "AZUR NICE",
        kpis: { flux: 1, traite: 2, erreur: 1, demandes: 0, factFournisseurs: 4, factClients: 1 },
      },
      {
        id: "azur-cannes",
        name: "AZUR CANNES",
        kpis: { flux: 2, traite: 5, erreur: 2, demandes: 1, factFournisseurs: 6, factClients: 2 },
      },
    ],
  },

  {
    id: "helios-advisory",
    name: "HELIOS ADVISORY",
    cabinets: [
      {
        id: "helios-strasbourg",
        name: "HELIOS STRASBOURG",
        kpis: { flux: 2, traite: 6, erreur: 2, demandes: 0, factFournisseurs: 8, factClients: 2 },
      },
    ],
  },

  {
    id: "cobalt-audit",
    name: "COBALT AUDIT",
    cabinets: [
      {
        id: "cobalt-paris",
        name: "COBALT PARIS",
        kpis: { flux: 3, traite: 9, erreur: 7, demandes: 2, factFournisseurs: 13, factClients: 4 },
      },
    ],
  },

  {
    id: "lumen-comptabilite",
    name: "LUMEN COMPTABILITÉ",
    cabinets: [
      {
        id: "lumen-dijon",
        name: "LUMEN DIJON",
        kpis: { flux: 1, traite: 3, erreur: 1, demandes: 0, factFournisseurs: 4, factClients: 1 },
      },
      {
        id: "lumen-besancon",
        name: "LUMEN BESANÇON",
        kpis: { flux: 1, traite: 2, erreur: 1, demandes: 0, factFournisseurs: 3, factClients: 1 },
      },
    ],
  },

  {
    id: "sigma-groupe",
    name: "SIGMA GROUPE",
    cabinets: [
      {
        id: "sigma-angers",
        name: "SIGMA ANGERS",
        kpis: { flux: 2, traite: 5, erreur: 3, demandes: 1, factFournisseurs: 6, factClients: 2 },
      },
    ],
  },

  {
    id: "altitude-conseil",
    name: "ALTITUDE CONSEIL",
    cabinets: [
      {
        id: "altitude-chambery",
        name: "ALTITUDE CHAMBÉRY",
        kpis: { flux: 1, traite: 2, erreur: 1, demandes: 0, factFournisseurs: 3, factClients: 1 },
      },
    ],
  },

  {
    id: "neptune-experts",
    name: "NEPTUNE EXPERTS",
    cabinets: [
      {
        id: "neptune-tours",
        name: "NEPTUNE TOURS",
        kpis: { flux: 2, traite: 6, erreur: 2, demandes: 0, factFournisseurs: 7, factClients: 2 },
      },
    ],
  },
];


export const enterprises: Enterprise[] = rawEnterprises.map((e) => ({
  ...e,
  cabinets: e.cabinets.map((c) => ({
    ...c,
    kpis: {
      ...c.kpis,
      flux: Math.max(1, c.kpis.flux), // ✅ flux toujours > 0
    },
  })),
}));

/* -------------------------------------------------------------------------- */
/*  B) Types Flux (une seule fois, sans doublons)                              */
/* -------------------------------------------------------------------------- */

export type FluxStatus = "traite" | "erreur" | "attente" | "supprime";

export type FluxCounts = {
  traite: number;
  erreur: number;
  attente: number;
  supprime: number;
};

export type CompanyFluxSummary = {
  id: string;      // ex: "import-factures-csv"
  label: string;   // ex: "Import Factures CSV"
  counts: FluxCounts;
};

export type FluxColumnType = "text" | "money" | "date" | "number";

export type FluxColumn = {
  key: string;
  header: string;
  type?: FluxColumnType;
  className?: string;
};

export type FluxRow = {
  id: string;
  status: FluxStatus;
  data: Record<string, unknown>;
};

export type CompanyFluxDetails = {
  fluxId: string;
  columns: FluxColumn[];
  rows: FluxRow[];
  meta?: {
    lastSyncAt?: string;
    source?: string;
  };
};

/* -------------------------------------------------------------------------- */
/* C) Génération fluxByCabinetId + fluxDetailsByCabinetId (flux > 0 uniquement) */
/*    - Synchronisés : counts == nb de rows par statut                          */
/*    - Volume maîtrisé (pour éviter 200 lignes)                                */
/* -------------------------------------------------------------------------- */

type FluxTemplate = {
  baseId: string;
  label: string;
  source: string;
  columns: FluxColumn[];
  makeData: (i: number, status: FluxStatus, cabinetId: string) => Record<string, unknown>;
};

const TEMPLATES: FluxTemplate[] = [
  {
    baseId: "import-factures-csv",
    label: "Import Factures CSV",
    source: "CSV",
    columns: [
      { key: "fileName", header: "Fichier", type: "text" },
      { key: "period", header: "Période", type: "text" },
      { key: "rows", header: "Lignes", type: "number", className: "text-right" },
      { key: "amount", header: "Montant", type: "money", className: "text-right tabular-nums" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
    ],
    makeData: (i, status, cabinetId) => ({
      fileName: `${cabinetId}_factures_${status}_${String(i).padStart(2, "0")}.csv`,
      period: "Avril 2026",
      rows: 120 + i * (status === "erreur" ? 4 : 2),
      amount: 800 + i * (status === "erreur" ? 120 : 75),
      createdAt: `2026-04-${String(5 + (i % 20)).padStart(2, "0")}T${status === "erreur" ? "11" : "09"}:15:00Z`,
    }),
  },
  {
    baseId: "import-factures-pdf",
    label: "Import Factures/Avoirs PDF",
    source: "PDF",
    columns: [
      { key: "document", header: "Document", type: "text" },
      { key: "supplier", header: "Fournisseur", type: "text" },
      { key: "invoiceNo", header: "N° Facture", type: "text" },
      { key: "amount", header: "Montant", type: "money", className: "text-right tabular-nums" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
      { key: "reason", header: "Motif", type: "text" },
    ],
    makeData: (i, status, cabinetId) => ({
      document: `${status === "erreur" ? "FACT_ERR" : "FACT"}_${cabinetId}_${2000 + i}.pdf`,
      supplier: ["FOURNI A", "FOURNI B", "FOURNI C"][i % 3],
      invoiceNo: `F-${2000 + i}`,
      amount: 300 + i * 110,
      createdAt: `2026-04-${String(10 + (i % 18)).padStart(2, "0")}T14:20:00Z`,
      reason: status === "erreur" ? (i % 2 === 0 ? "OCR KO" : "Fournisseur introuvable") : "Reconnu",
    }),
  },
  {
    baseId: "import-stripe-payouts",
    label: "Import Stripe (Règlements)",
    source: "Stripe",
    columns: [
      { key: "batch", header: "Batch", type: "text" },
      { key: "account", header: "Compte", type: "text" },
      { key: "txCount", header: "Transactions", type: "number", className: "text-right" },
      { key: "amount", header: "Montant", type: "money", className: "text-right tabular-nums" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
      { key: "message", header: "Message", type: "text" },
    ],
    makeData: (i, status, cabinetId) => ({
      batch: `STR-PAY-${cabinetId}-2026-04-${String(10 + (i % 18)).padStart(2, "0")}`,
      account: `acct_0${(i % 2) + 1}`,
      txCount: 50 + i * 10,
      amount: 1500 + i * 250,
      createdAt: `2026-04-${String(10 + (i % 18)).padStart(2, "0")}T09:20:00Z`,
      message: status === "erreur" ? (i % 2 === 0 ? "Erreur mapping compte" : "Transactions invalides") : "Import terminé",
    }),
  },
  {
    baseId: "import-stripe-refunds",
    label: "Import Stripe (Remboursements)",
    source: "Stripe",
    columns: [
      { key: "refundId", header: "Refund ID", type: "text" },
      { key: "chargeId", header: "Charge", type: "text" },
      { key: "reason", header: "Raison", type: "text" },
      { key: "amount", header: "Montant", type: "money", className: "text-right tabular-nums" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
    ],
    makeData: (i, status, cabinetId) => ({
      refundId: `re_${cabinetId}_${1000 + i}`,
      chargeId: `ch_${7000 + i}`,
      reason: status === "erreur" ? (i % 2 === 0 ? "Incohérence montant" : "Référence introuvable") : "Client",
      amount: 20 + i * 35,
      createdAt: `2026-04-${String(12 + (i % 16)).padStart(2, "0")}T08:10:00Z`,
    }),
  },
  {
    baseId: "import-aimara",
    label: "Import Aimara",
    source: "Aimara",
    columns: [
      { key: "job", header: "Job", type: "text" },
      { key: "durationMs", header: "Durée (ms)", type: "number", className: "text-right tabular-nums" },
      { key: "message", header: "Message", type: "text" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
    ],
    makeData: (i, status, cabinetId) => ({
      job: `AIM-${cabinetId}-2026-04-${String(10 + (i % 18)).padStart(2, "0")}`,
      durationMs: 1800 + i * 250,
      message: status === "erreur" ? (i % 3 === 0 ? "Token expiré" : i % 3 === 1 ? "Timeout API" : "Mapping invalide") : "Synchronisé",
      createdAt: `2026-04-${String(10 + (i % 18)).padStart(2, "0")}T07:45:00Z`,
    }),
  },
  {
    baseId: "controles-manuels",
    label: "Contrôles manuels",
    source: "Interne",
    columns: [
      { key: "control", header: "Contrôle", type: "text" },
      { key: "scope", header: "Périmètre", type: "text" },
      { key: "assignee", header: "Assigné à", type: "text" },
      { key: "createdAt", header: "Date", type: "date", className: "whitespace-nowrap text-slate-600" },
      { key: "comment", header: "Commentaire", type: "text" },
    ],
    makeData: (i, status) => ({
      control: ["Rapprochement", "TVA", "Doublons", "Justificatifs"][i % 4],
      scope: ["Avril 2026", "T2 2026", "Mars 2026"][i % 4],
      assignee: ["Alice", "Karim", "Sofia"][i % 4],
      createdAt: `2026-04-${String(10 + (i % 18)).padStart(2, "0")}T10:05:00Z`,
      comment: status === "erreur" ? (i % 2 === 0 ? "Action requise" : "Incohérence détectée") : "OK - validé",
    }),
  },
];

function cap(n: number, max: number) {
  return Math.max(0, Math.min(n, max));
}

function distribute(total: number, parts: number) {
  const p = Math.max(1, parts);
  const base = Math.floor(total / p);
  const rest = total % p;
  return Array.from({ length: p }, (_, i) => base + (i < rest ? 1 : 0));
}

function makeRows(t: FluxTemplate, cabinetId: string, counts: FluxCounts): FluxRow[] {
  const rows: FluxRow[] = [];

  const push = (status: FluxStatus, n: number) => {
    for (let i = 1; i <= n; i++) {
      rows.push({
        id: `${t.baseId}-${status}-${cabinetId}-${i}`,
        status,
        data: t.makeData(i, status, cabinetId),
      });
    }
  };

  push("traite", counts.traite);
  push("erreur", counts.erreur);
  push("attente", counts.attente);
  push("supprime", counts.supprime);

  return rows;
}

function buildCabinetFlux(cabinetId: string, kpis: { flux: number; traite: number; erreur: number; demandes: number }) {
  // ✅ flux non null seulement
  if (kpis.flux <= 0) {
    return { summaries: [] as CompanyFluxSummary[], details: {} as Record<string, CompanyFluxDetails> };
  }

  const nFlux = Math.max(1, kpis.flux); // ✅ respecte exactement kpis.flux
  const templates = Array.from({ length: nFlux }, (_, i) => TEMPLATES[i % TEMPLATES.length]);

  // ✅ Volumes UI-friendly (détails < 50 lignes/flux)
  const totalTraite = cap(kpis.traite, 25);
  const totalErreur = cap(kpis.erreur, 25);
  const totalAttente = cap(kpis.demandes, 10);
  const totalSupprime = 0;

  const traiteParts = distribute(totalTraite, nFlux);
  const erreurParts = distribute(totalErreur, nFlux);
  const attenteParts = distribute(totalAttente, nFlux);
  const supprimeParts = distribute(totalSupprime, nFlux);

  const summaries: CompanyFluxSummary[] = [];
  const details: Record<string, CompanyFluxDetails> = {};

  templates.forEach((t, idx) => {
    // ✅ id unique si kpis.flux > nombre de templates (ex: 7)
    const fluxId = idx < TEMPLATES.length ? t.baseId : `${t.baseId}-${idx + 1}`;

    const counts: FluxCounts = {
      traite: traiteParts[idx] ?? 0,
      erreur: erreurParts[idx] ?? 0,
      attente: attenteParts[idx] ?? 0,
      supprime: supprimeParts[idx] ?? 0,
    };

    summaries.push({ id: fluxId, label: t.label, counts });

    details[fluxId] = {
      fluxId,
      meta: { source: t.source, lastSyncAt: "2026-04-23T12:22:00Z" },
      columns: t.columns,
      rows: makeRows(t, cabinetId, counts),
    };
  });

  return { summaries, details };
}

// ✅ Exports finaux (flux non null seulement)
export const fluxByCabinetId: Record<string, CompanyFluxSummary[]> = {};
export const fluxDetailsByCabinetId: Record<string, Record<string, CompanyFluxDetails>> = {};

for (const e of enterprises) {
  for (const c of e.cabinets) {
    const built = buildCabinetFlux(c.id, {
      flux: c.kpis.flux,
      traite: c.kpis.traite,
      erreur: c.kpis.erreur,
      demandes: c.kpis.demandes,
    });

    fluxByCabinetId[c.id] = built.summaries;
    fluxDetailsByCabinetId[c.id] = built.details;
  }
}
// ✅ Override : EBS ETUDE -> Contrôles manuels sans erreur
{
  const cabinetId = "ebs-etude";
  const fluxId = "controles-manuels";

  const list = fluxByCabinetId[cabinetId];
  if (list) {
    const idx = list.findIndex((f) => f.id === fluxId);
    if (idx !== -1) {
      // on garde traite/attente/supprime comme tu veux, mais erreur = 0
      list[idx] = {
        ...list[idx],
        counts: {
          ...list[idx].counts,
          erreur: 0,
        },
      };
    }
  }
}
// ✅ Override détails : aucune ligne "erreur" dans le flux "controles-manuels"
{
  const cabinetId = "ebs-etude";
  const fluxId = "controles-manuels";

  const d = fluxDetailsByCabinetId[cabinetId]?.[fluxId];
  if (d) {
    // on transforme toutes les lignes "erreur" en "traite" (ou on les retire)
    d.rows = d.rows.map((r) =>
      r.status === "erreur" ? { ...r, status: "traite" } : r
    );

    // Et on peut aussi s'assurer que le meta est cohérent (optionnel)
    d.meta = { ...(d.meta ?? {}), lastSyncAt: "2026-04-23T12:22:00Z" };
  }
}
{
  const cabinetId = "ebs-etude";
  const fluxId = "controles-manuels";

  const d = fluxDetailsByCabinetId[cabinetId]?.[fluxId];
  const list = fluxByCabinetId[cabinetId];

  if (d && list) {
    const counts = { traite: 0, erreur: 0, attente: 0, supprime: 0 };
    for (const r of d.rows) counts[r.status]++;

    const idx = list.findIndex((f) => f.id === fluxId);
    if (idx !== -1) {
      list[idx] = { ...list[idx], counts };
    }
  }
}

/* 

const executeFlux = async () => {
  if (isExecuting) return;

  setIsExecuting(true);
  try {
    // ✅ ton traitement local (overrides -> traite)
    let executed = 0;
    setOverrides((prev) => {
      const next = { ...prev };
      rows.forEach((r) => {
        const eff = next[r.id] ?? r.status;
        if (eff !== "supprime") {
          next[r.id] = "traite";
          executed += 1;
        }
      });
      return next;
    });

    setSelectedIds(new Set());

    // ✅ mock delay (simule API)
    await new Promise((res) => setTimeout(res, 900));

    showToast("success", `▶ Flux exécuté : ${executed} ligne${executed > 1 ? "s" : ""} traitée${executed > 1 ? "s" : ""}.`);
  } finally {
    setIsExecuting(false);
  }
}; */