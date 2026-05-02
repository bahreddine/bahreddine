import type { Enterprise } from "./types";
import { enterprises as enterprisesFallback } from "./mock"; // fallback initial

const LS_KEY = "mock_enterprises_v1";

export function loadEnterprises(): Enterprise[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return enterprisesFallback;
    const parsed = JSON.parse(raw) as Enterprise[];
    return Array.isArray(parsed) ? parsed : enterprisesFallback;
  } catch {
    return enterprisesFallback;
  }
}

export function saveEnterprises(list: Enterprise[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

export function slugify(input: string) {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // enlève accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function companyIdExists(list: Enterprise[], enterpriseId: string, companyId: string) {
  const e = list.find((x) => x.id === enterpriseId);
  if (!e) return false;
  return e.cabinets.some((c) => c.id === companyId);
}

export function addCompanyToEnterprise(
  list: Enterprise[],
  enterpriseId: string,
  company: { id: string; name: string }
): Enterprise[] {
  const idx = list.findIndex((e) => e.id === enterpriseId);
  if (idx === -1) throw new Error("Entreprise introuvable.");

  const e = list[idx];

  const nextCompany = {
    id: company.id,
    name: company.name,
    kpis: {
      flux: 1,
      traite: 0,
      erreur: 0,
      demandes: 0,
      factFournisseurs: 0,
      factClients: 0,
    },
  };

  const next: Enterprise[] = [...list];
  next[idx] = { ...e, cabinets: [...e.cabinets, nextCompany] };
  return next;
}