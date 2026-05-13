import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Carrito from "./pages/Carrito";
import Facturacion from "./pages/Facturacion";

import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminProductos from "./admin/pages/AdminProductos";

import AdminFacturas from "./admin/pages/AdminFacturas";

import "./App.css";

export default function App() {
  const location = useLocation();
  const estaEnAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="bg-gray-50 min-h-screen">

      {!estaEnAdmin && <Navbar />}

      <Routes>
        {/* SITIO */}
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/facturacion" element={<Facturacion />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/productos" element={<AdminProductos />} />
        <Route path="/admin/facturas" element={<AdminFacturas />} />

      </Routes>
    </div>
  );
}