import {
  Home,
  Building2,
  UserPlus 
  /* ArrowLeftRight,
  ShoppingCart,
  TrendingUp,
  FileText, */
} from "lucide-react";
import type { UserRole } from "../../auth/auth.types";

export type SidebarItem = {
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
  getTo: (ctx: {
    enterpriseId?: string;
    companyId?: string;
  }) => string;
};

export const sidebarItems: SidebarItem[] = [
  {
    label: "Accueil",
    icon: Home,
    roles: ["admin", "client", "societe"],
    getTo: () => "/dashboard",
  },
  {
    label: "Entreprises",
    icon: Building2,
    roles: ["admin", "client", "societe"],
    getTo: ({ enterpriseId }) =>
      enterpriseId ? `/entreprises/${enterpriseId}` : "/entreprises",
  },
  
{
  label: "Créer un compte",
  icon: UserPlus,
  roles: ["admin", "client"],
  getTo: () => "/comptes/nouveau",
},

];