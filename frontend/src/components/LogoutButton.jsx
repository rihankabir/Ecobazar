import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LogoutButton() {

  const { logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {

    logout();

    navigate("/login", { replace: true });

  }

  return (
    <button
      className="btn btn-danger"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}

export default LogoutButton;