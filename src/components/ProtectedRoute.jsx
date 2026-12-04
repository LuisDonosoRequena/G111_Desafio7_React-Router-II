import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

// Solo permite el acceso si hay token; si no, redirige a /login.
export function ProtectedRoute({ children }) {
  const { token } = useUser();
  return token ? children : <Navigate to="/login" replace />;
}

// Solo permite el acceso si NO hay token (login y register); si hay token, redirige al home.
export function PublicOnlyRoute({ children }) {
  const { token } = useUser();
  return token ? <Navigate to="/" replace /> : children;
}
