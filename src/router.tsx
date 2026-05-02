import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "./app/AppShell";

import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EntreprisesListPage } from "./features/enterprises/pages/EntreprisesListPage";
import { EnterprisePage } from "./pages/EnterprisePage";
import { CompanyPage } from "./pages/CompanyPage";
import { DetailsSocietePage } from "./features/societes/pages/DetailSocietePage";
import { RequireRole } from "./router/RequireRole";

import { RequireAuth } from "./router/RequireAuth";
import { DetailsFluxPage } from "./features/societes/pages/DetailsFluxPage";
import { CreateAccountPage } from "./features/auth/CreateAccountPage";

export const router = createBrowserRouter([
  // ✅ Route PUBLIQUE
  { path: "/login", element: <LoginPage /> },

  // ✅ Routes PROTÉGÉES
  {
    element: <RequireAuth />,
    children: [
      {
        path: "/",
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: "dashboard", element: <DashboardPage /> },

          // ✅ Page centrale (admin / client / société) — Option A
          { path: "entreprises", element: <EntreprisesListPage /> },

          // ✅ Créer un compte (admin + client) — societe interdit
          {
            element: (
              <RequireRole
                allow={["admin", "client"]}
                redirectTo="/dashboard"
              />
            ),
            children: [
              { path: "comptes/nouveau", element: <CreateAccountPage /> },
            ],
          },

          // ✅ Route ENTREPRISE (layout + sous-pages entreprise)
          {
            path: "entreprises/:enterpriseId",
            element: <EnterprisePage />,
            children: [
              { index: true, element: <Navigate to="societes" replace /> },
              { path: "societes", element: <EntreprisesListPage /> },

              {
                path: "transactions",
                element: <div>Transactions (Entreprise)</div>,
              },
              { path: "achats", element: <div>Achats (Entreprise)</div> },
              { path: "ventes", element: <div>Ventes (Entreprise)</div> },
              { path: "documents", element: <div>Documents (Entreprise)</div> },
            ],
          },

          // ✅ Route SOCIÉTÉ (layout + sous-pages société)
          {
            path: "entreprises/:enterpriseId/societes/:companyId",
            element: <CompanyPage />,
            children: [
              // ✅ IMPORTANT : détail société par défaut (comme avant)
              { index: true, element: <DetailsSocietePage /> },
              { path: "flux/:fluxId", element: <DetailsFluxPage /> },

              {
                path: "transactions",
                element: <div>Transactions (Société)</div>,
              },
              { path: "achats", element: <div>Achats (Société)</div> },
              { path: "documents", element: <div>Documents (Société)</div> },
            ],
          },

          // ✅ (optionnel mais très utile) fallback pour éviter 404 brutaux
          { path: "*", element: <Navigate to="/entreprises" replace /> },
        ],
      },
    ],
  },
]);
