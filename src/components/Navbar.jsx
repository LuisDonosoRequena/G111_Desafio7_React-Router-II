import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

export default function NavBar() {
  const { total, cartCount } = useCart();
  const { token, logout } = useUser();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container flex-wrap">
        <Link className="navbar-brand fw-bold" to="/">🍕 Pizzería Mamma Mia!</Link>
        <div className="navbar-links d-flex flex-wrap align-items-center gap-2">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>🍕 Home</NavLink>
          {token ? (
            <>
              <NavLink to="/profile" className="nav-link">👤 Profile</NavLink>
              <button type="button" className="nav-link btn btn-link" onClick={logout}>🔒 Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">🔓 Login</NavLink>
              <NavLink to="/register" className="nav-link">🔐 Register</NavLink>
            </>
          )}
          <Link to="/cart" className="btn btn-outline-info btn-sm">🛒 Total: ${total.toLocaleString("es-CL")} ({cartCount})</Link>
        </div>
      </div>
    </nav>
  );
}
