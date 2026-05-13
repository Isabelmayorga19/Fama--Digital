import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../components/CarritoContext";
import { Minus, Plus, Trash2, ShoppingCart, Receipt } from "lucide-react";

export default function Carrito() {
  const {
    carrito,
    eliminarProducto,
    total,
    vaciarCarrito,
    aumentarCantidad,
    disminuirCantidad,
  } = useCarrito();

  const navigate = useNavigate();

  if (carrito.length === 0) {
    return (
      <div className="carrito-page">
        <div className="carrito-overlay"></div>

        <div className="carrito-empty-card">
          <div className="carrito-empty-icon">
            <ShoppingCart size={42} />
          </div>

          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos para continuar con tu compra.</p>

          <Link to="/productos" className="carrito-btn carrito-btn-primary">
            Ver productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="carrito-page">
      <div className="carrito-overlay"></div>

      <div className="carrito-container">

        <div className="carrito-header">
          <h1>🧾 Carrito de compras</h1>
          <p>Revisa tus productos antes de continuar a facturación.</p>
        </div>

        <div className="carrito-grid">

          {  }
          <div className="carrito-list">
            {carrito.map((p) => (
              <div key={p.id} className="carrito-card">

                <div className="carrito-img-box">
                  {p.imagen_url ? (
                    <img
                      src={p.imagen_url}
                      alt={p.nombre}
                      className="carrito-img"
                    />
                  ) : (
                    <div className="carrito-img-placeholder">🥩</div>
                  )}
                </div>

                <div className="carrito-info">
                  <h3>{p.nombre}</h3>

                  <p className="carrito-unit-price">
                    Precio unitario: ${Number(p.precio).toLocaleString("es-CO")}
                  </p>

                  { }
                  <div className="carrito-cantidad">

                    <button
                      type="button"
                      onClick={() => disminuirCantidad(p.id)}
                      className="carrito-qty-btn carrito-qty-btn-minus"
                      aria-label={`Disminuir cantidad de ${p.nombre}`}
                    >
                      <Minus size={18} strokeWidth={3} />
                    </button>

                    <span className="carrito-cantidad-numero">
                      {p.cantidad}
                    </span>

                    <button
                      type="button"
                      onClick={() => aumentarCantidad(p.id)}
                      className="carrito-qty-btn carrito-qty-btn-plus"
                      aria-label={`Aumentar cantidad de ${p.nombre}`}
                    >
                      <Plus size={18} strokeWidth={3} />
                    </button>

                  </div>
                </div>

                {}
                <div className="carrito-side">

                  <p className="carrito-subtotal">
                    ${Number(p.precio * p.cantidad).toLocaleString("es-CO")}
                  </p>

                  <button
                    type="button"
                    onClick={() => eliminarProducto(p.id)}
                    className="carrito-delete-btn"
                    aria-label={`Eliminar ${p.nombre}`}
                  >
                    <Trash2 size={18} strokeWidth={2.5} />
                  </button>

                </div>

              </div>
            ))}
          </div>

          {}
          <div className="carrito-summary">

            <div className="carrito-summary-header">
              <Receipt size={22} />
              <h3>Resumen</h3>
            </div>

            <div className="carrito-summary-line">
              <span>Productos</span>
              <strong>{carrito.length}</strong>
            </div>

            <div className="carrito-summary-line">
              <span>Unidades</span>
              <strong>
                {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
              </strong>
            </div>

            <div className="carrito-summary-total">
              <span>Total a pagar</span>
              <strong>${Number(total).toLocaleString("es-CO")}</strong>
            </div>

            <div className="carrito-summary-actions">

              <button
                type="button"
                onClick={vaciarCarrito}
                className="carrito-btn carrito-btn-secondary"
              >
                Vaciar carrito
              </button>

              <button
                type="button"
                onClick={() => navigate("/facturacion")}
                className="carrito-btn carrito-btn-primary"
              >
                Facturar ahora
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}