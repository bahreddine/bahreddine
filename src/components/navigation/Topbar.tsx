import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { ArrowLeft } from "lucide-react";
import { enterprises } from "../../data/mock";
import { EnterpriseCombobox } from "./EnterpriseCombobox";
import { CabinetCombobox } from "./CabinetCombobox";
import { useEnterprise } from "../../state/useEnterprise";
import { ClientProfileMenu } from "./ClientProfileMenu";

export function Topbar() {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const { enterpriseId, cabinetId } = useParams();

  const isPageEntreprises = pathname === "/entreprises";
  const isCabinetPage = pathname.startsWith("/e/") && pathname.includes("/c/");

  const { selectedEnterpriseId, setSelectedEnterpriseId } = useEnterprise();

  const selectedEnterprise =
    enterprises.find((e) => e.id === selectedEnterpriseId) ?? null;

  const enterpriseFromUrl = enterprises.find((e) => e.id === enterpriseId);
  const cabinets = enterpriseFromUrl?.cabinets ?? [];
  const selectedCabinet = cabinets.find((c) => c.id === cabinetId) ?? null;
  const { user } = useAuth();
  const showEnterpriseSearch = user?.role === "admin";

  // Exemple: tu peux mettre le client/entreprise sélectionné ici
  /* const displayName = user?.companyId ?? user?.role ?? "Client";
  const email = user?.enterpriseId; */

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        {/* Retour */}
        {isCabinetPage && (
          <Link
            to="/entreprises"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la liste des entreprises
          </Link>
        )}

        {/* Titre + badge */}
        <div className="flex items-center gap-3 truncate">
          {/* <span className="text-sm font-medium text-slate-700">
            {isPageEntreprises && "Entreprises"}
            {isCabinetPage && enterpriseFromUrl?.name}
          </span> */}

          {isCabinetPage && (
            <span className="rounded-full bg-[#289295]/12 px-3 py-1 text-xs font-semibold text-[#289295]">
              Societé actif
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-3">
          {isPageEntreprises && showEnterpriseSearch && (
            <EnterpriseCombobox
              enterprises={enterprises}
              value={selectedEnterprise}
              onChange={(e) => setSelectedEnterpriseId(e ? e.id : null)}
            />
          )}

          {isCabinetPage && (
            <CabinetCombobox
              cabinets={cabinets}
              value={selectedCabinet}
              onChange={(c) =>
                c && enterpriseId && nav(`/e/${enterpriseId}/c/${c.id}`)
              }
            />
          )}
        </div>
      </div>

      {/* droite: profile menu */}
      <ClientProfileMenu
        displayName={user?.name ?? "Utilisateur"}
        email={user?.email}
      />
    </header>
  );
}
