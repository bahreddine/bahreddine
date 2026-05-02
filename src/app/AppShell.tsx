import { Outlet } from "react-router-dom";
import { Topbar } from "../components/navigation/Topbar";
import { useAuth } from "../auth/useAuth";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { Sidebar } from "../components/sidebar/Sidebar";

export function AppShell() {
  const { user } = useAuth();
  return (
    <div
      className="
        min-h-screen 
        bg-gradient-to-br
        from-[#F7FCFC]
        via-[#F5F8FF]
        to-[#FFF4EC]
        overflow-x-hidden
      "
    >
    <div className="flex h-screen overflow-x-hidden">
  <Sidebar />

  <div className="flex flex-1 flex-col overflow-x-hidden">
    <Topbar />

    <main className="flex-1 overflow-y-auto px-6 py-6" key={user?.id ?? "guest"}>
      <Breadcrumbs />
      <Outlet />
    </main>
  </div>
</div>
</div>
  );
}
