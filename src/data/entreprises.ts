export type EntrepriseRow = {
  name: string;
  notifications: number;
  transATraiter: number;
  aJustifier: number;
  demandes: number;
  factFournisseurs: number;
  factClients: number;
  cabinet: string;
};

export const entreprises: EntrepriseRow[] = [
  { name: "EBS DECISION", notifications: 0, transATraiter: 10, aJustifier: 66, demandes: 0, factFournisseurs: 5, factClients: 0, cabinet: "Cabinet Demo" },
  { name: "GROUPE EBS", notifications: 6, transATraiter: 131, aJustifier: 6185, demandes: 0, factFournisseurs: 430, factClients: 45, cabinet: "Cabinet Demo" },
  { name: "EBS DEMAT", notifications: 0, transATraiter: 5, aJustifier: 142, demandes: 0, factFournisseurs: 19, factClients: 0, cabinet: "Cabinet Demo" },
  { name: "EBS FINANCES", notifications: 0, transATraiter: 6, aJustifier: 236, demandes: 0, factFournisseurs: 43, factClients: 2, cabinet: "Cabinet Demo" },
];