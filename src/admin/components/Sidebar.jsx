import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, FileText, House } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { to: "/admin/productos", label: "Productos", icon: <Package size={18} /> },
    { to: "/admin/facturas", label: "Facturas", icon: <FileText size={18} /> },
    { to: "/", label: "Volver al sitio", icon: <House size={18} /> },
  ];

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Admin Cárnicos</h2>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`sidebar-link ${location.pathname === link.to ? "active" : ""}`}
          >
            <span className="sidebar-icon">{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}