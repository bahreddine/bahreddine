import { Link, useLocation, useParams } from "react-router-dom";
import { enterprises } from "../../data/mock";

export function Breadcrumbs() {
  const location = useLocation();
  const { enterpriseId, companyId } = useParams<{
    enterpriseId?: string;
    companyId?: string;
  }>();

  // On n'affiche PAS de breadcrumb sur la page liste
  if (location.pathname === "/entreprises") {
    return null;
  }

  const enterprise = enterprises.find(
    (e) => e.id === enterpriseId
  );

  const cabinet = enterprise?.cabinets.find(
    (c) => c.id === companyId
  );

  return (
    <nav className="mb-4 text-sm text-slate-600">
      <ol className="flex items-center gap-2">
        {/* Entreprises */}
        <li>
          <Link
            to="/entreprises"
            className="hover:underline text-[#289295]"
          >
            Entreprises
          </Link>
        </li>

        {enterprise && (
          <>
            <li>›</li>
            <li>
              <Link
                to={`/entreprises/${enterprise.id}`}
                className="hover:underline text-[#289295]"
              >
                {enterprise.name}
              </Link>
            </li>
          </>
        )}

        {cabinet && (
          <>
            <li>›</li>
            <li className="font-semibold text-slate-900">
              {cabinet.name}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}