import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../auth/useAuth";
import { SidebarLink } from "../sidebar/SidebarLink";


export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <SidebarLink
      to="#"
      asButton
      onClick={handleLogout}
      icon={LogOut}
      label="Déconnexion"
    />
  );
}