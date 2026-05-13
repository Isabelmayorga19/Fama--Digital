import { Link, useLocation } from "react-router-dom";
import { House, Beef, ShoppingCart, Shield, Menu } from "lucide-react";
import { useCarrito } from "./CarritoContext";
import { useState } from "react";

export default function Navbar() {
  const { carrito } = useCarrito();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);

  const cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  const links = [
    { to: "/", label: "Inicio", icon: <House size={18} /> },
    { to: "/productos", label: "Productos", icon: <Beef size={18} /> },
    { to: "/carrito", label: "Carrito", icon: <ShoppingCart size={18} />, carrito: true },
  ];

  return (
    <nav className="navbar-main">
      <Link to="/" className="navbar-brand">
        <span className="navbar-logo">🥩</span>
        <div className="navbar-brand-text">
          <span className="navbar-title">CÁRNICOS SAMUEL</span>
          <span className="navbar-subtitle">Calidad y frescura</span>
        </div>
      </Link>

      <div className="navbar-links">
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-card ${location.pathname === item.to ? "nav-card-active" : ""}`}
          >
            <span className="nav-card-icon">{item.icon}</span>
            <span>{item.label}</span>

            {item.carrito && cantidad > 0 && (
              <span className="nav-badge">{cantidad}</span>
            )}
          </Link>
        ))}

        {/* BOTÓN HAMBURGUESA */}
        <button
          className="menu-toggle"
          onClick={() => setShowMenu(!showMenu)}
        >
          <Menu size={22} />
        </button>

        {/* MENÚ DESPLEGABLE */}
        {showMenu && (
          <div className="menu-dropdown">
            <Link
              to="/admin"
              className={`nav-admin ${
                location.pathname.startsWith("/admin") ? "nav-admin-active" : ""
              }`}
              onClick={() => setShowMenu(false)}
            >
              <Shield size={18} />
              <span>Admin</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}