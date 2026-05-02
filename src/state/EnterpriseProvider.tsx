import { useMemo, useState } from "react";
import { EnterpriseContext } from "./EnterpriseContext";

export function EnterpriseProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedEnterpriseId, setSelectedEnterpriseId] = useState<
    string | null
  >(null);

  const value = useMemo(
    () => ({ selectedEnterpriseId, setSelectedEnterpriseId }),
    [selectedEnterpriseId],
  );

  return (
    <EnterpriseContext.Provider value={value}>
      {children}
    </EnterpriseContext.Provider>
  );
}
