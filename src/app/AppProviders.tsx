import { RouterProvider } from "react-router-dom";
import { router } from "../router";
import { EnterpriseProvider } from "../state/EnterpriseProvider";
import { CabinetSearchProvider } from "../state/CabinetSearchContext";
import { useAuth } from "../auth/useAuth";

export default function AppProviders() {
  const { user } = useAuth();

  return (
    <EnterpriseProvider key={user?.id ?? "guest"}>
      <CabinetSearchProvider>
        <RouterProvider router={router} />
      </CabinetSearchProvider>
    </EnterpriseProvider>
  );
}