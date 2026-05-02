export type EntrepriseRow = {
  name: string;

  flux: number;        // ex notifications
  traite: number;      // ex transATraiter
  erreur: number;      // ex aJustifier

  demandes: number;
  factFournisseurs: number;
  factClients: number;

  cabinet: string;
};

export type EntrepriseFilters = {
  search: string;

  // filtres par existence
  onlyWithFlux: boolean;     // flux > 0
  onlyWithTraite: boolean;   // traite > 0
  onlyWithErreur: boolean;   // erreur > 0

  // filtres par seuil
  minFlux?: number;
  minTraite?: number;
  minErreur?: number;
};