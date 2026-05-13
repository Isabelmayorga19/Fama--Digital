import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useCarrito } from "../components/CarritoContext";
import { ShoppingCart, PackageCheck, Flag } from "lucide-react";

export default function Productos() {

  const [productos, setProductos] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const { agregarProducto } = useCarrito();

  useEffect(() => {

    const cargarProductos = async () => {
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("❌ Error cargando productos:", error.message);
        return;
      }

      setProductos(data || []);
    };

    cargarProductos();

  }, []);

  const manejarAgregar = (producto) => {

    if (Number(producto.stock) <= 0) {
      setMensaje(`❌ ${producto.nombre} está agotado`);
      setTimeout(() => setMensaje(""), 1800);
      return;
    }

    agregarProducto(producto);

    setMensaje(`${producto.nombre} agregado al carrito 🛒`);
    setTimeout(() => setMensaje(""), 1800);
  };

  return (

    <div className="productos-page">

      <div className="productos-header">
        <span className="productos-badge">Catálogo disponible</span>

        <h1 className="productos-title">
          Nuestros productos
        </h1>

        <p className="productos-subtitle">
          Descubre cortes y productos seleccionados con calidad, frescura y excelente sabor.
        </p>
      </div>

      {mensaje && (
        <div className="mensaje-toast">
          {mensaje}
        </div>
      )}

      {productos.length === 0 ? (

        <div className="productos-empty">
          <p>No hay productos disponibles.</p>
        </div>

      ) : (

        <div className="productos-grid">

          {productos.map((p) => {

            const stock = Number(p.stock || 0);
            const agotado = stock <= 0;
            const stockBajo = stock > 0 && stock <= 2;

            return (

              <div key={p.id} className="producto-card-pro">

                <div className="producto-img-wrap">

                  {p.imagen_url ? (
                    <img
                      src={p.imagen_url}
                      alt={p.nombre}
                      className="producto-img-pro"
                    />
                  ) : (
                    <div className="producto-img-fallback">🥩</div>
                  )}

                  <div className="producto-badge-stock">

                    {agotado ? (
                      <span className="badge badge-flag">
                        <Flag size={14} /> Agotado
                      </span>

                    ) : stockBajo ? (
                      <span className="badge badge-warning">
                        <Flag size={14} /> Stock bajo
                      </span>

                    ) : (
                      <span className="badge badge-success">
                        <PackageCheck size={14} /> Disponible
                      </span>
                    )}

                  </div>

                </div>

                <div className="producto-body">

                  <h3 className="producto-title">
                    {p.nombre}
                  </h3>

                  {p.descripcion && (
                    <p className="producto-desc">
                      {p.descripcion}
                    </p>
                  )}

                  <div className="producto-meta">

                    <p className="producto-price">
                      ${Number(p.precio || 0).toLocaleString("es-CO")}
                    </p>

                    <p className="producto-stock">
                      Stock: {stock}
                    </p>

                  </div>

                  <button
                    type="button"
                    className="producto-btn"
                    onClick={() => manejarAgregar(p)}
                    disabled={agotado}
                  >
                    <ShoppingCart size={18} />
                    {agotado ? "No disponible" : "Agregar al carrito"}
                  </button>

                </div>

              </div>

            );
          })}

        </div>

      )}

    </div>
  );
}