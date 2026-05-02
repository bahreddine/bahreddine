export type UserRole = "admin" | "client" | "societe";

export type AuthUser = {

  id: string;
  name: string;
  email: string;
  role: UserRole;

  // contexte optionnel (très utile pour navigation/sidebars)
  enterpriseId?: string;
  companyId?: string;

  // optionnel
  avatarColor?: string;

};