import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { supabase } from "../../supabase";
import "../admin.css";

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    imagen_url: "",
  });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error cargando productos:", error);
      return;
    }

    setProductos(data || []);
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const limpiarFormulario = () => {
    setForm({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      imagen_url: "",
    });
    setEditandoId(null);
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    const productoData = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      imagen_url: form.imagen_url.trim(),
    };

    if (
      !productoData.nombre ||
      !productoData.descripcion ||
      Number.isNaN(productoData.precio) ||
      Number.isNaN(productoData.stock)
    ) {
      alert("Completa todos los campos correctamente.");
      return;
    }

    let error = null;

    if (editandoId) {
      const res = await supabase
        .from("productos")
        .update(productoData)
        .eq("id", editandoId);

      error = res.error;
    } else {
      const res = await supabase.from("productos").insert([productoData]);
      error = res.error;
    }

    if (error) {
      console.error("Error guardando producto:", error);
      alert("Error guardando producto.");
      return;
    }

    limpiarFormulario();
    cargarProductos();
  };

  const editarProducto = (producto) => {
    setForm({
      nombre: producto.nombre || "",
      descripcion: producto.descripcion || "",
      precio: producto.precio || "",
      stock: producto.stock || "",
      imagen_url: producto.imagen_url || "",
    });

    setEditandoId(producto.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const eliminarProducto = async (id) => {
    const confirmar = window.confirm("¿Eliminar este producto?");
    if (!confirmar) return;

    const { error } = await supabase
      .from("productos")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error eliminando producto:", error);
      alert("No se pudo eliminar el producto.");
      return;
    }

    if (editandoId === id) {
      limpiarFormulario();
    }

    cargarProductos();
  };

  return (
    <AdminLayout>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Productos</h1>
          <p className="admin-page-subtitle">
            Gestiona el catálogo de productos del sistema.
          </p>
        </div>
      </div>

      <form onSubmit={guardarProducto} className="bg-white mb-6">
        <h2 className="admin-panel-title">
          {editandoId ? "Editar producto" : "Registrar producto"}
        </h2>

        <div className="admin-form-grid">
          <input
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={manejarCambio}
          />

          <input
            name="descripcion"
            placeholder="Descripción"
            value={form.descripcion}
            onChange={manejarCambio}
          />

          <input
            name="precio"
            type="number"
            placeholder="Precio"
            value={form.precio}
            onChange={manejarCambio}
          />

          <input
            name="stock"
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={manejarCambio}
          />

          <input
            name="imagen_url"
            placeholder="URL de imagen"
            value={form.imagen_url}
            onChange={manejarCambio}
            className="full-width"
          />
        </div>

        <div className="admin-actions" style={{ marginTop: "16px" }}>
          <button type="submit">
            {editandoId ? "Actualizar producto" : "Guardar producto"}
          </button>

          {editandoId && (
            <button
              type="button"
              className="btn-neutral"
              onClick={limpiarFormulario}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="w-full bg-white text-black">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>
                  <img
                    src={p.imagen_url}
                    alt={p.nombre}
                    className="product-img"
                  />
                </td>

                <td>{p.nombre}</td>

                <td className="descripcion-col">{p.descripcion}</td>

                <td>${Number(p.precio).toLocaleString("es-CO")}</td>

                <td>{p.stock}</td>

                <td>
                  {Number(p.stock) <= 0 ? (
                    <span className="badge badge-danger">Agotado</span>
                  ) : Number(p.stock) <= 2 ? (
                    <span className="badge badge-warning">Stock bajo</span>
                  ) : (
                    <span className="badge badge-success">Disponible</span>
                  )}
                </td>

                <td>
                  <div className="admin-actions">
                    <button
                      type="button"
                      className="btn"
                      onClick={() => editarProducto(p)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => eliminarProducto(p.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {productos.length === 0 && (
              <tr>
                <td colSpan="7" className="admin-muted">
                  No hay productos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}