import { Link } from "react-router-dom";
import { ShieldCheck, Beef, ShoppingCart, Star, Truck, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-overlay"></div>

      <div className="home-card animate-fadeIn">
        <span className="home-badge">Calidad y frescura para tu mesa</span>

        <h1 className="home-title">
          Bienvenido a <span>Cárnicos Samuel</span> 🥩
        </h1>

        <p className="home-description">
          Productos  seleccionados con calidad, frescura y sabor.
          Encuentra precios especiales y opciones ideales para tu hogar
          o negocio, con una experiencia de compra rápida y confiable.
        </p>

        <div className="home-buttons">
          <Link to="/productos" className="home-btn home-btn-primary">
            Ver productos
          </Link>

          <Link to="/carrito" className="home-btn home-btn-secondary">
            Ir al carrito
          </Link>
        </div>

        { }
        <div className="home-features">

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <ShieldCheck size={26} />
            </div>
            <h3>Calidad garantizada</h3>
            <p>Seleccionamos productos frescos y confiables para cada compra.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Beef size={26} />
            </div>
            <h3>Variedad cárnica</h3>
            <p>Cortes, embutidos y opciones ideales para tu mesa o negocio.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <ShoppingCart size={26} />
            </div>
            <h3>Compra rápida</h3>
            <p>Explora, agrega al carrito y genera tu factura fácilmente.</p>
          </div>

        </div>

        { }
        <div className="home-benefits">

          <div className="benefit">
            <Star size={22} />
            <span>Productos seleccionados</span>
          </div>

          <div className="benefit">
            <Truck size={22} />
            <span>Entrega rápida</span>
          </div>

          <div className="benefit">
            <Clock size={22} />
            <span>Compra en minutos</span>
          </div>

        </div>

      </div>
    </div>
  );
}