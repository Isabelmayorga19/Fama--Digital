import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { supabase } from "../../supabase";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import "../admin.css";

export default function AdminDashboard() {
  const [totalProductos, setTotalProductos] = useState(0);
  const [totalFacturas, setTotalFacturas] = useState(0);
  const [ventasTotales, setVentasTotales] = useState(0);
  const [ventasDelDia, setVentasDelDia] = useState(0);
  const [stockBajo, setStockBajo] = useState([]);
  const [productoCaro, setProductoCaro] = useState(null);
  const [ultimaFactura, setUltimaFactura] = useState(null);
  const [facturas, setFacturas] = useState([]);
  const [cargando, setCargando] = useState(true);
  

  useEffect(() => {
    cargarDashboard();
  }, []);

  const cargarDashboard = async () => {
    setCargando(true);

    try {
      const { data: productos, error: errorProductos } = await supabase
        .from("productos")
        .select("*");

      const { data: facturasData, error: errorFacturas } = await supabase
        .from("facturas")
        .select("*")
        .order("id", { ascending: false });

      if (errorProductos) throw errorProductos;
      if (errorFacturas) throw errorFacturas;

      const productosList = productos || [];
      const facturasList = facturasData || [];

      setFacturas(facturasList);
      setTotalProductos(productosList.length);
      setTotalFacturas(facturasList.length);

      const totalVentas = facturasList.reduce(
        (acc, factura) => acc + Number(factura.total || 0),
        0
      );
      setVentasTotales(totalVentas);

      const hoy = new Date().toISOString().split("T")[0];
      const ventasHoy = facturasList
        .filter((f) => f.fecha === hoy)
        .reduce((acc, factura) => acc + Number(factura.total || 0), 0);

      setVentasDelDia(ventasHoy);

      const bajos = productosList.filter((p) => Number(p.stock || 0) <= 2);
      setStockBajo(bajos);

      if (productosList.length > 0) {
        const caro = [...productosList].sort(
          (a, b) => Number(b.precio || 0) - Number(a.precio || 0)
        )[0];
        setProductoCaro(caro);
      } else {
        setProductoCaro(null);
      }

      if (facturasList.length > 0) {
        setUltimaFactura(facturasList[0]);
      } else {
        setUltimaFactura(null);
      }
    } catch (error) {
      console.error("Error cargando dashboard:", error);
    } finally {
      setCargando(false);
    }
  };

  const datosGrafica = useMemo(() => {
    return facturas
      .slice(0, 7)
      .reverse()
      .map((factura, index) => ({
        nombre: factura.numero ? factura.numero.slice(-4) : `F${index + 1}`,
        total: Number(factura.total || 0),
      }));
  }, [facturas]);

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-subtitle">
            Resumen general del sistema cárnico.
          </p>
        </div>

        <button type="button" onClick={cargarDashboard}>
          Actualizar datos
        </button>
      </div>

      {cargando ? (
        <div className="bg-white">
          <p className="admin-muted">Cargando estadísticas...</p>
        </div>
      ) : (
        <>
          <div className="admin-cards">
            <div className="admin-card">
              <h3>Total productos</h3>
              <p>{totalProductos}</p>
            </div>

            <div className="admin-card">
              <h3>Total facturas</h3>
              <p>{totalFacturas}</p>
            </div>

            <div className="admin-card">
              <h3>Ventas totales</h3>
              <p>${ventasTotales.toLocaleString("es-CO")}</p>
            </div>

            <div className="admin-card">
              <h3>Ventas del día</h3>
              <p>${ventasDelDia.toLocaleString("es-CO")}</p>
            </div>
          </div>

          <div className="bg-white">
            <h2 className="admin-panel-title">Gráfica de últimas ventas</h2>

            {datosGrafica.length === 0 ? (
              <p className="admin-muted">No hay facturas para graficar.</p>
            ) : (
              <div className="chart-box">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={datosGrafica}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="nombre" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${Number(value).toLocaleString("es-CO")}`} />
                    <Bar dataKey="total" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="admin-dashboard-grid">
            <div className="bg-white">
              <h2 className="admin-panel-title">Productos con stock bajo</h2>

              {stockBajo.length === 0 ? (
                <p className="admin-muted">No hay productos con stock bajo.</p>
              ) : (
                <div className="admin-list">
                  {stockBajo.map((producto) => (
                    <div key={producto.id} className="admin-list-item">
                      <div>
                        <strong>{producto.nombre}</strong>
                        <p className="admin-muted">
                          Stock actual: {producto.stock}
                        </p>
                      </div>

                      {Number(producto.stock) <= 0 ? (
                        <span className="badge badge-danger">Agotado</span>
                      ) : (
                        <span className="badge badge-warning">Stock bajo</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white">
              <h2 className="admin-panel-title">Producto más caro</h2>

              {productoCaro ? (
                <div className="admin-highlight-card">
                  <img
                    src={productoCaro.imagen_url}
                    alt={productoCaro.nombre}
                    className="product-img"
                  />
                  <div>
                    <h3>{productoCaro.nombre}</h3>
                    <p className="admin-muted">{productoCaro.descripcion}</p>
                    <p className="admin-price">
                      ${Number(productoCaro.precio).toLocaleString("es-CO")}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="admin-muted">No hay productos registrados.</p>
              )}
            </div>

            <div className="bg-white">
              <h2 className="admin-panel-title">Última factura registrada</h2>

              {ultimaFactura ? (
                <div className="admin-list-item">
                  <div>
                    <strong>{ultimaFactura.numero}</strong>
                    <p className="admin-muted">
                      Cliente: {ultimaFactura.cliente}
                    </p>
                    <p className="admin-muted">
                      Fecha: {ultimaFactura.fecha}
                    </p>
                  </div>

                  <span className="badge badge-success">
                    ${Number(ultimaFactura.total).toLocaleString("es-CO")}
                  </span>
                </div>
              ) : (
                <p className="admin-muted">No hay facturas registradas.</p>
              )}
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}