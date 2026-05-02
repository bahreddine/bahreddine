import type { Enterprise } from "./types";
export const enterprises: Enterprise[] = [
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
          erreur: 142,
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
          erreur: 1174,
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
          erreur: 627,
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
          erreur: 236,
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
          erreur: 149,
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
          erreur: 87,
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
        kpis: {
          flux: 4,
          traite: 12,
          erreur: 364,
          demandes: 3,
          factFournisseurs: 22,
          factClients: 8,
        },
      },
      {
        id: "nova-marseille",
        name: "NOVA MARSEILLE",
        kpis: {
          flux: 2,
          traite: 9,
          erreur: 251,
          demandes: 0,
          factFournisseurs: 15,
          factClients: 4,
        },
      },
      {
        id: "nova-nantes",
        name: "NOVA NANTES",
        kpis: {
          flux: 0,
          traite: 3,
          erreur: 73,
          demandes: 0,
          factFournisseurs: 5,
          factClients: 1,
        },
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
        kpis: {
          flux: 7,
          traite: 22,
          erreur: 912,
          demandes: 4,
          factFournisseurs: 34,
          factClients: 13,
        },
      },
      {
        id: "atlas-lille",
        name: "ATLAS LILLE",
        kpis: {
          flux: 1,
          traite: 6,
          erreur: 188,
          demandes: 1,
          factFournisseurs: 9,
          factClients: 2,
        },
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
        kpis: {
          flux: 3,
          traite: 14,
          erreur: 521,
          demandes: 2,
          factFournisseurs: 18,
          factClients: 6,
        },
      },
      {
        id: "zenith-bordeaux",
        name: "ZENITH BORDEAUX",
        kpis: {
          flux: 0,
          traite: 5,
          erreur: 96,
          demandes: 0,
          factFournisseurs: 7,
          factClients: 1,
        },
      },
      {
        id: "zenith-toulouse",
        name: "ZENITH TOULOUSE",
        kpis: {
          flux: 1,
          traite: 7,
          erreur: 134,
          demandes: 1,
          factFournisseurs: 10,
          factClients: 2,
        },
      },
    ],
  },
];

// ✅ Libellés de flux (métier) par société (cabinet.id)
export const fluxLabelsByCabinetId: Record<string, string[]> = {
  "ebs-etude": [
    "Import Factures CSV",
    "Import Factures/Avoirs PDF",
    "Import Stripe (Règlements)",
    "Import Stripe (Remboursements)",
    "Import Aimara",
    "Contrôles manuels",
  ],

  // (optionnel) d'autres sociétés si tu veux :
  "ebs-expert": [
    "Import Factures CSV",
    "Import Stripe (Règlements)",
    "Contrôles manuels",
  ],
};
// src/data/mock.ts

export type FluxStatusCounts = {
  traite: number;
  erreur: number;
  attente: number;
  supprime: number;
};






// src/data/mock.ts

export type FluxStatus = "traite" | "erreur" | "attente" | "supprime";

export type FluxCounts = {
  traite: number;
  erreur: number;
  attente: number;
  supprime: number;
};

export type CompanyFluxSummary = {
  id: string;       // ex: "import-factures-csv"
  label: string;    // ex: "Import Factures CSV"
  counts: FluxCounts;
};

export type FluxColumnType = "text" | "money" | "date" | "number" | "badge";

export type FluxColumn = {
  key: string;          // ex: "fileName", "amount"
  header: string;       // ex: "Fichier"
  type?: FluxColumnType;
  className?: string;   // ex: "text-right"
};

export type FluxRow = {
  id: string;
  status: FluxStatus;
  // ✅ Colonnes variables : chaque flux peut avoir un data différent
  data: Record<string, unknown>;
};

export type CompanyFluxDetails = {
  fluxId: string;
  columns: FluxColumn[];
  rows: FluxRow[];

  // optionnel : si ton API renvoie aussi des infos utiles
  meta?: {
    lastSyncAt?: string;
    source?: string; // ex: "CSV", "Stripe"
  };
};



// ✅ Données MOCK “comme l’API” : flux par société (cabinet.id)
// src/data/mock.ts

export const fluxByCabinetId: Record<string, CompanyFluxSummary[]> = {
  "ebs-etude": [
    {
      id: "import-factures-csv",
      label: "Import Factures CSV",
      counts: { traite: 5, erreur: 10, attente: 0, supprime: 0 },
    },
    {
      id: "import-factures-pdf",
      label: "Import Factures/Avoirs PDF",
      counts: { traite: 2, erreur: 6, attente: 0, supprime: 0 },
    },
    {
      id: "import-stripe-payouts",
      label: "Import Stripe (Règlements)",
      counts: { traite: 3, erreur: 5, attente: 0, supprime: 0 },
    },
    {
      id: "import-stripe-refunds",
      label: "Import Stripe (Remboursements)",
      counts: { traite: 1, erreur: 4, attente: 0, supprime: 0 },
    },
    {
      id: "import-aimara",
      label: "Import Aimara",
      counts: { traite: 1, erreur: 3, attente: 0, supprime: 0 },
    },
    {
      id: "controles-manuels",
      label: "Contrôles manuels",
      counts: { traite: 1, erreur: 2, attente: 0, supprime: 0 },
    },
  ],

  // (optionnel) autres sociétés
  "ebs-expert": [
    {
      id: "import-factures-csv",
      label: "Import Factures CSV",
      counts: { traite: 2, erreur: 3, attente: 0, supprime: 0 },
    },
    {
      id: "import-stripe-payouts",
      label: "Import Stripe (Règlements)",
      counts: { traite: 1, erreur: 1, attente: 0, supprime: 0 },
    },
  ],
};

// src/data/mock.ts

export const fluxDetailsByCabinetId: Record<
  string,
  Record<string, CompanyFluxDetails>
> = {
  "ebs-etude": {
    // ✅ Flux 1 : Import Factures CSV
    "import-factures-csv": {
      fluxId: "import-factures-csv",
      meta: { source: "CSV", lastSyncAt: "2026-04-23T10:30:00Z" },
      columns: [
        { key: "fileName", header: "Fichier", type: "text" },
        { key: "period", header: "Période", type: "text" },
        { key: "rows", header: "Lignes", type: "number", className: "text-right" },
        { key: "amount", header: "Montant", type: "money", className: "text-right" },
        { key: "createdAt", header: "Date", type: "date" },
      ],
      rows: [
        {
          id: "csv-001",
          status: "traite",
          data: {
            fileName: "factures_2026_03.csv",
            period: "Mars 2026",
            rows: 248,
            amount: 8900,
            createdAt: "2026-04-20T09:10:00Z",
          },
        },
        {
          id: "csv-002",
          status: "erreur",
          data: {
            fileName: "factures_2026_04.csv",
            period: "Avril 2026",
            rows: 312,
            amount: 12540.2,
            createdAt: "2026-04-23T10:22:00Z",
          },
        },
      ],
    },

    // ✅ Flux 2 : PDF (colonnes différentes)
    "import-factures-pdf": {
      fluxId: "import-factures-pdf",
      meta: { source: "PDF", lastSyncAt: "2026-04-22T16:40:00Z" },
      columns: [
        { key: "document", header: "Document", type: "text" },
        { key: "supplier", header: "Fournisseur", type: "text" },
        { key: "invoiceNo", header: "N° Facture", type: "text" },
        { key: "amount", header: "Montant", type: "money", className: "text-right" },
      ],
      rows: [
        {
          id: "pdf-1001",
          status: "erreur",
          data: {
            document: "FACT_1033.pdf",
            supplier: "FOURNI B",
            invoiceNo: "F-1033",
            amount: 980,
          },
        },
        {
          id: "pdf-1002",
          status: "traite",
          data: {
            document: "AVOIR_0021.pdf",
            supplier: "FOURNI A",
            invoiceNo: "A-0021",
            amount: 450,
          },
        },
      ],
    },

    // ✅ Flux 3 : Stripe (colonnes différentes)
    "import-stripe-payouts": {
      fluxId: "import-stripe-payouts",
      meta: { source: "Stripe", lastSyncAt: "2026-04-23T09:15:00Z" },
      columns: [
        { key: "batch", header: "Batch", type: "text" },
        { key: "account", header: "Compte", type: "text" },
        { key: "txCount", header: "Transactions", type: "number", className: "text-right" },
        { key: "amount", header: "Montant", type: "money", className: "text-right" },
      ],
      rows: [
        {
          id: "stp-01",
          status: "traite",
          data: { batch: "STR-PAY-2026-04-22", account: "acct_01", txCount: 240, amount: 18450.55 },
        },
        {
          id: "stp-02",
          status: "erreur",
          data: { batch: "STR-PAY-2026-04-23", account: "acct_01", txCount: 120, amount: 9200 },
        },
      ],
    },

    // ✅ Flux 4 : Stripe refunds (colonnes différentes)
    "import-stripe-refunds": {
      fluxId: "import-stripe-refunds",
      meta: { source: "Stripe", lastSyncAt: "2026-04-23T09:20:00Z" },
      columns: [
        { key: "refundId", header: "Refund ID", type: "text" },
        { key: "reason", header: "Raison", type: "text" },
        { key: "amount", header: "Montant", type: "money", className: "text-right" },
        { key: "createdAt", header: "Date", type: "date" },
      ],
      rows: [
        { id: "ref-01", status: "erreur", data: { refundId: "re_0192", reason: "Erreur mapping", amount: 120, createdAt: "2026-04-23T08:10:00Z" } },
        { id: "ref-02", status: "traite", data: { refundId: "re_0193", reason: "OK", amount: 80, createdAt: "2026-04-22T14:05:00Z" } },
      ],
    },

    // ✅ Flux 5 : Aimara (colonnes différentes)
    "import-aimara": {
      fluxId: "import-aimara",
      meta: { source: "Aimara", lastSyncAt: "2026-04-23T07:50:00Z" },
      columns: [
        { key: "job", header: "Job", type: "text" },
        { key: "message", header: "Message", type: "text" },
        { key: "createdAt", header: "Date", type: "date" },
      ],
      rows: [
        { id: "ai-01", status: "erreur", data: { job: "AIM-2026-04-23", message: "Token expiré", createdAt: "2026-04-23T07:45:00Z" } },
        { id: "ai-02", status: "traite", data: { job: "AIM-2026-04-20", message: "Synchronisé", createdAt: "2026-04-20T11:12:00Z" } },
      ],
    },

    // ✅ Flux 6 : Contrôles manuels (colonnes différentes)
    "controles-manuels": {
      fluxId: "controles-manuels",
      meta: { source: "Interne", lastSyncAt: "2026-04-23T10:05:00Z" },
      columns: [
        { key: "control", header: "Contrôle", type: "text" },
        { key: "scope", header: "Périmètre", type: "text" },
        { key: "assignee", header: "Assigné à", type: "text" },
      ],
      rows: [
        { id: "cm-01", status: "traite", data: { control: "Rapprochement", scope: "Avril", assignee: "Alice" } },
        { id: "cm-02", status: "erreur", data: { control: "TVA", scope: "T2", assignee: "Karim" } },
      ],
    },
  },
};