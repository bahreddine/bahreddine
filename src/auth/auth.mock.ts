import type { AuthUser, UserRole } from "./auth.types";

export type MockUserRecord = AuthUser & {
  password: string;
};

export const mockUsers: MockUserRecord[] = [
  // -------------------------
  // ADMIN (voit tous les clients)
  // -------------------------
  {
    id: "u-admin-1",
    name: "Admin",
    email: "admin@demo.com",
    password: "admin",
    role: "admin",
  },

  // -------------------------
  // CLIENTS (voient 1 client = leur enterpriseId)
  // -------------------------
  {
    id: "u-client-ebs",
    name: "GROUPE EBS",
    email: "ebs@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "groupe-ebs",
  },
  {
    id: "u-client-horizon",
    name: "HORIZON CLOUD",
    email: "horizon@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "horizon-cloud",
  },
  {
    id: "u-client-nova",
    name: "NOVA PARTNERS",
    email: "nova@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "nova-partners",
  },
  {
    id: "u-client-atlas",
    name: "ATLAS CONSEIL",
    email: "atlas@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "atlas-conseil",
  },
  {
    id: "u-client-zenith",
    name: "ZENITH AUDIT",
    email: "zenith@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "zenith-audit",
  },
  {
    id: "u-client-orion",
    name: "ORION FINANCE",
    email: "orion@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "orion-finance",
  },
  {
    id: "u-client-kepler",
    name: "KEPLER CONSEIL",
    email: "kepler@demo.com",
    password: "client",
    role: "client",
    enterpriseId: "kepler-conseil",
  },

  // -------------------------
  // SOCIÉTÉS (voient 1 société = enterpriseId + companyId)
  // -------------------------

  // GROUPE EBS
  {
    id: "u-societe-ebs-etude",
    name: "EBS ETUDE",
    email: "ebs-etude@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "groupe-ebs",
    companyId: "ebs-etude",
  },
  {
    id: "u-societe-ebs-it",
    name: "EBS IT SERVICES",
    email: "ebs-it@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "groupe-ebs",
    companyId: "ebs-it",
  },
  {
    id: "u-societe-ebs-demat",
    name: "EBS DEMAT",
    email: "ebs-demat@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "groupe-ebs",
    companyId: "ebs-demat",
  },

  // HORIZON CLOUD
  {
    id: "u-societe-horizon-idf",
    name: "HORIZON IDF",
    email: "horizon-idf@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "horizon-cloud",
    companyId: "horizon-idf",
  },
  {
    id: "u-societe-horizon-paris",
    name: "HORIZON PARIS",
    email: "horizon-paris@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "horizon-cloud",
    companyId: "horizon-paris",
  },

  // NOVA PARTNERS
  {
    id: "u-societe-nova-lyon",
    name: "NOVA LYON",
    email: "nova-lyon@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "nova-partners",
    companyId: "nova-lyon",
  },
  {
    id: "u-societe-nova-marseille",
    name: "NOVA MARSEILLE",
    email: "nova-marseille@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "nova-partners",
    companyId: "nova-marseille",
  },

  // ATLAS CONSEIL
  {
    id: "u-societe-atlas-paris",
    name: "ATLAS PARIS",
    email: "atlas-paris@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "atlas-conseil",
    companyId: "atlas-paris",
  },
  {
    id: "u-societe-atlas-lille",
    name: "ATLAS LILLE",
    email: "atlas-lille@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "atlas-conseil",
    companyId: "atlas-lille",
  },

  // ZENITH AUDIT
  {
    id: "u-societe-zenith-paris",
    name: "ZENITH PARIS",
    email: "zenith-paris@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "zenith-audit",
    companyId: "zenith-paris",
  },
  {
    id: "u-societe-zenith-bordeaux",
    name: "ZENITH BORDEAUX",
    email: "zenith-bordeaux@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "zenith-audit",
    companyId: "zenith-bordeaux",
  },

  // KEPLER CONSEIL
  {
    id: "u-societe-kepler-lyon",
    name: "KEPLER LYON",
    email: "kepler-lyon@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "kepler-conseil",
    companyId: "kepler-lyon",
  },
  {
    id: "u-societe-kepler-grenoble",
    name: "KEPLER GRENOBLE",
    email: "kepler-grenoble@demo.com",
    password: "societe",
    role: "societe",
    enterpriseId: "kepler-conseil",
    companyId: "kepler-grenoble",
  },
];

// Utilitaire : trouver un utilisateur par email
export function findMockUserByEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  return mockUsers.find((u) => u.email.toLowerCase() === normalized);
}

// Utilitaire : vérifier un login (retourne l'utilisateur sans password)
export function validateMockLogin(email: string, password: string): AuthUser {
  const record = findMockUserByEmail(email);

  if (!record) throw new Error("Email introuvable");
  if (record.password !== password) throw new Error("Mot de passe incorrect");

  // on retire le password du user retourné
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _pwd, ...user } = record;
  return user;
}

// Couleur par rôle (optionnel)
export function defaultAvatarColor(role: UserRole) {
  switch (role) {
    case "admin":
      return "#84cc16"; // lime-500
    case "client":
      return "#289295"; // brand
    case "societe":
      return "#22c55e"; // green-500
  }
}