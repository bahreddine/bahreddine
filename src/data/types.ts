export type Kpis = {
  flux: number;
  traite: number;
  erreur: number;
  demandes: number;
  factFournisseurs: number;
  factClients: number;
};

export type Cabinet = {
  id: string;
  name: string;
  kpis: Kpis;
};

export type Enterprise = {
  id: string;
  name: string;
  cabinets: Cabinet[];
};