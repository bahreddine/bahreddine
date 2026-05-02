/* import type { Enterprise, Kpis } from "../data/mock";

export const zeroKpis: Kpis = {
  notifications: 0,
  transATraiter: 0,
  aJustifier: 0,
  demandes: 0,
  factFournisseurs: 0,
  factClients: 0,
};

export function sumEnterpriseKpis(e: Enterprise): Kpis {
  return e.cabinets.reduce((acc, c) => {
    acc.notifications += c.kpis.notifications;
    acc.transATraiter += c.kpis.transATraiter;
    acc.aJustifier += c.kpis.aJustifier;
    acc.demandes += c.kpis.demandes;
    acc.factFournisseurs += c.kpis.factFournisseurs;
    acc.factClients += c.kpis.factClients;
    return acc;
  }, { ...zeroKpis });
} */
import type { Enterprise, Kpis } from "../data/types";

export function sumEnterpriseKpis(enterprise: Enterprise): Kpis {
  return enterprise.cabinets.reduce<Kpis>(
    (acc, cabinet) => ({
      flux: acc.flux + cabinet.kpis.flux,
      traite: acc.traite + cabinet.kpis.traite,
      erreur: acc.erreur + cabinet.kpis.erreur,
      demandes: acc.demandes + cabinet.kpis.demandes,
      factFournisseurs: acc.factFournisseurs + cabinet.kpis.factFournisseurs,
      factClients: acc.factClients + cabinet.kpis.factClients,
    }),
    {
      flux: 0,
      traite: 0,
      erreur: 0,
      demandes: 0,
      factFournisseurs: 0,
      factClients: 0,
    }
  );
}