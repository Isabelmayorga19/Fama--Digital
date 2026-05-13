import { Link, useNavigate } from "react-router-dom";
import "../admin.css";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin");
  };

  return (
    <nav className="admin-navbar w-full py-3 px-6 flex justify-between items-center">

      {}
      <div className="flex items-center gap-6">

        <Link
          to="/admin/dashboard"
          className="admin-title"
        >
          ADMIN • CÁRNICOS
        </Link>

        <Link
          to="/admin/productos"
          className="admin-link"
        >
          Productos
        </Link>

        <Link
          to="/admin/facturas"
          className="admin-link"
        >
          Facturas
        </Link>
      </div>

      { }
      <div className="flex items-center gap-3">

        { }
        <button
          onClick={() => navigate("/")}
          className="admin-btn-view"
        >
          Ver sitio
        </button>

        { }
        <button
          onClick={logout}
          className="admin-btn-logout"
        >
          Cerrar sesión
        </button>

      </div>
    </nav>
  );
}
