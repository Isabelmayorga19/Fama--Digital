import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout.jsx";
import { supabase } from "../../supabase";
import "../admin.css";

export default function AdminFacturas() {
  const [facturas, setFacturas] = useState([]);
  const [detalles, setDetalles] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const cargarFacturas = async () => {
    setCargando(true);
    setErrorMsg("");

    const { data, error } = await supabase
      .from("facturas")
      .select("id, numero, cliente, total, fecha, items, estado")
      .order("id", { ascending: false });

    console.log("FACTURAS CARGADAS =>", data);
    console.log("ERROR FACTURAS =>", error);

    if (error) {
      console.error("Error cargando facturas:", error);
      setErrorMsg(error.message || "No se pudieron cargar las facturas.");
      setFacturas([]);
      setCargando(false);
      return;
    }

    setFacturas(Array.isArray(data) ? data : []);
    setCargando(false);
  };

  useEffect(() => {
    cargarFacturas();
  }, []);

  const verDetalles = async (id) => {
    const { data, error } = await supabase
      .from("facturas")
      .select("id, numero, cliente, total, fecha, items")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error cargando detalle:", error);
      alert("No se pudo cargar el detalle de la factura.");
      return;
    }

    setDetalles(data);
  };

  const eliminarFactura = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar esta factura?");
    if (!confirmar) return;

    const { error } = await supabase
      .from("facturas")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error eliminando factura:", error);
      alert("No se pudo eliminar la factura.");
      return;
    }

    if (detalles?.id === id) {
      setDetalles(null);
    }

    cargarFacturas();
  };

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Historial de facturas</h1>
          <p className="admin-page-subtitle">
            Consulta, revisa y elimina facturas registradas.
          </p>
        </div>

        <button type="button" onClick={cargarFacturas}>
          Recargar
        </button>
      </div>

      {cargando && (
        <div className="bg-white">
          <p className="admin-muted">Cargando facturas...</p>
        </div>
      )}

      {!cargando && errorMsg && (
        <div className="bg-white">
          <p className="badge badge-danger">Error</p>
          <p style={{ marginTop: "10px" }}>{errorMsg}</p>
        </div>
      )}

      {!cargando && !errorMsg && (
        <div className="bg-white" style={{ marginBottom: "16px" }}>
          <strong>Total facturas cargadas:</strong> {facturas.length}
        </div>
      )}

      {!cargando && !errorMsg && facturas.length === 0 && (
        <div className="bg-white">
          <p className="admin-muted">No hay facturas registradas todavía.</p>
        </div>
      )}

      {!cargando && !errorMsg && facturas.length > 0 && (
        <div className="admin-table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Número</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Fecha</th>
                <th>Acciones</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {facturas.map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{f.numero}</td>
                  <td>{f.cliente}</td>
                  <td>${Number(f.total || 0).toLocaleString("es-CO")}</td>
                  <td>{f.fecha}</td>
                  <td>
                    <div className="admin-actions">
                      <button
                        type="button"
                        onClick={() => verDetalles(f.id)}
                      >
                        Ver
                      </button>

                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => eliminarFactura(f.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                  <td>
                    <span className={
                      f.estado === "pagado"
                        ? "badge badge-success"
                        : "badge badge-danger"
                    }>
                      {f.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {detalles && (
        <div className="bg-white mt-6">
          <h2 className="admin-panel-title">Detalle de factura</h2>

          <p><b>ID:</b> {detalles.id}</p>
          <p><b>Número:</b> {detalles.numero}</p>
          <p><b>Cliente:</b> {detalles.cliente}</p>
          <p><b>Total:</b> ${Number(detalles.total || 0).toLocaleString("es-CO")}</p>
          <p><b>Fecha:</b> {detalles.fecha}</p>

          <h3 style={{ marginTop: "18px", marginBottom: "12px" }}>Productos</h3>

          {Array.isArray(detalles.items) && detalles.items.length > 0 ? (
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Precio</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {detalles.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.nombre}</td>
                      <td>{item.cantidad}</td>
                      <td>${Number(item.precio || 0).toLocaleString("es-CO")}</td>
                      <td>
                        $
                        {Number(
                          (item.precio || 0) * (item.cantidad || 0)
                        ).toLocaleString("es-CO")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <pre>{JSON.stringify(detalles.items, null, 2)}</pre>
          )}

          <div className="admin-actions" style={{ marginTop: "16px" }}>
            <button
              type="button"
              className="btn-neutral"
              onClick={() => setDetalles(null)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}