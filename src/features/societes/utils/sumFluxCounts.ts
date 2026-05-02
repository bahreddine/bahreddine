export type FluxCounts = {
  traite: number;
  erreur: number;
  attente: number;
  supprime: number;
};

export type FluxWithCounts = {
  counts: Partial<FluxCounts>;
};

/**
 * (Optionnel) Somme des counts sur tous les flux.
 * Utile si tu veux encore un total "items" quelque part.
 */
export function sumFluxCounts(fluxes: FluxWithCounts[]): FluxCounts {
  return fluxes.reduce<FluxCounts>(
    (acc, f) => ({
      traite: acc.traite + (f.counts.traite ?? 0),
      erreur: acc.erreur + (f.counts.erreur ?? 0),
      attente: acc.attente + (f.counts.attente ?? 0),
      supprime: acc.supprime + (f.counts.supprime ?? 0),
    }),
    { traite: 0, erreur: 0, attente: 0, supprime: 0 }
  );
}

/**
 * ✅ NOUVELLE logique Résumé (niveau SOCIÉTÉ)
 * On compte des FLUX, pas des items.
 *
 * - erreurFlux: nombre de flux dont erreur > 0
 * - traiteFlux: nombre de flux dont erreur === 0
 * - attenteFlux: nombre de flux dont attente > 0 (optionnel)
 * - supprimeFlux: nombre de flux dont supprime > 0 (optionnel)
 */
export function countFluxByStatus(fluxes: FluxWithCounts[]) {
  let erreurFlux = 0;
  let traiteFlux = 0;
  let attenteFlux = 0;
  let supprimeFlux = 0;

  for (const f of fluxes) {
    const e = f.counts.erreur ?? 0;
    const a = f.counts.attente ?? 0;
    const s = f.counts.supprime ?? 0;

    if (e > 0) erreurFlux += 1;
    else traiteFlux += 1;

    if (a > 0) attenteFlux += 1;
    if (s > 0) supprimeFlux += 1;
  }

  return { traiteFlux, erreurFlux, attenteFlux, supprimeFlux, totalFlux: fluxes.length };
}