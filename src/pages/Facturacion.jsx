import { useState } from "react";
import { useCarrito } from "../components/CarritoContext";
import { supabase } from "../supabase";
import generarFacturaPDF from "../components/FacturaPDF";
import { useNavigate } from "react-router-dom";

export default function Facturacion() {
  const { carrito, vaciarCarrito } = useCarrito();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState("Cliente General");

  const [mostrarPago, setMostrarPago] = useState(false);
  const [pagado, setPagado] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [confirmarPago, setConfirmarPago] = useState(false);

  const [tarjeta, setTarjeta] = useState("");
  const [nombreTarjeta, setNombreTarjeta] = useState("");
  const [fecha, setFecha] = useState("");
  const [cvv, setCvv] = useState("");
  const [errorPago, setErrorPago] = useState("");

  const total = carrito.reduce(
    (acc, item) =>
      acc + Number(item.precio || 0) * Number(item.cantidad || 0),
    0
  );

  const generarNumeroFactura = () => {
    const d = new Date();
    return `FAC-${d.getFullYear()}${d.getMonth() + 1}${d.getDate()}-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
  };

  const validarPago = () => {
    if (tarjeta.length !== 16 || isNaN(tarjeta)) return "Tarjeta inválida";
    if (cvv.length !== 3 || isNaN(cvv)) return "CVV inválido";
    if (!nombreTarjeta.trim()) return "Nombre requerido";
    if (!fecha.includes("/")) return "Fecha inválida";
    return null;
  };

  const pagarYGuardar = async () => {
    const error = validarPago();
    if (error) {
      setErrorPago(error);
      return;
    }

    setErrorPago("");
    setProcesando(true);

    setTimeout(async () => {
      try {
        const ids = carrito.map((i) => i.id);

        const { data: productosDB } = await supabase
          .from("productos")
          .select("id, nombre, stock")
          .in("id", ids);

        const numeroFactura = generarNumeroFactura();

        const factura = {
          numero: numeroFactura,
          cliente,
          total,
          items: carrito,
          estado: "pagado", 
        };

        const { data: facturaInsertada } = await supabase
          .from("facturas")
          .insert([factura])
          .select()
          .single();

        for (const item of carrito) {
          const p = productosDB.find((x) => x.id === item.id);

          await supabase
            .from("productos")
            .update({ stock: p.stock - item.cantidad })
            .eq("id", item.id);
        }

        generarFacturaPDF({
          ...factura,
          id: facturaInsertada.id,
          fecha: facturaInsertada.fecha,
        });

        vaciarCarrito();
        setPagado(true);

        setTimeout(() => {
          navigate("/");
        }, 3000);

      } catch (e) {
        setErrorPago(e.message);
      } finally {
        setProcesando(false);
      }
    }, 2000);
  };

  return (
    <div className="facturacion-page">
      <div className="facturacion-card">

        <h1>💳 Pasarela de Pago</h1>

        <input
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          placeholder="Nombre del cliente"
        />

        <h2>Total: ${total.toLocaleString("es-CO")}</h2>

        {!mostrarPago && (
          <button onClick={() => setMostrarPago(true)} className="facturacion-btn">
            💳 Continuar al pago
          </button>
        )}

        {/* FORMULARIO */}
        {mostrarPago && !pagado && (
          <div className="pago-box">
            <h3>🔒 Pago seguro</h3>

            <input placeholder="Número de tarjeta" maxLength={16} value={tarjeta} onChange={(e) => setTarjeta(e.target.value)} />
            <input placeholder="Nombre en tarjeta" value={nombreTarjeta} onChange={(e) => setNombreTarjeta(e.target.value)} />
            <input placeholder="MM/AA" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            <input placeholder="CVV" maxLength={3} value={cvv} onChange={(e) => setCvv(e.target.value)} />

            {errorPago && <p className="error">{errorPago}</p>}

            <button onClick={() => setConfirmarPago(true)} className="facturacion-btn">
              Confirmar datos
            </button>
          </div>
        )}

        {/* 🧾 MODAL CON RESUMEN COMPLETO */}
        {confirmarPago && (
          <div className="modal-overlay">
            <div className="modal-box">

              <h3>🧾 Resumen de pago</h3>

              <div className="modal-lista">
                {carrito.map((item) => (
                  <div key={item.id} className="modal-item">
                    <span>{item.nombre} x{item.cantidad}</span>
                    <span>
                      ${(
                        Number(item.precio) * Number(item.cantidad)
                      ).toLocaleString("es-CO")}
                    </span>
                  </div>
                ))}
              </div>

              <h4>Total: ${total.toLocaleString("es-CO")}</h4>

              <p>¿Confirmas el pago?</p>

              <div className="modal-actions">
                <button
                  onClick={() => {
                    setConfirmarPago(false);
                    pagarYGuardar();
                  }}
                  className="facturacion-btn"
                >
                  ✅ Confirmar
                </button>

                <button
                  onClick={async () => {
                    const numeroFactura = generarNumeroFactura();

                    await supabase.from("facturas").insert([
                      {
                        numero: numeroFactura,
                        cliente,
                        total,
                        items: carrito,
                        estado: "cancelado", 
                      },
                    ]);

                    setConfirmarPago(false);
                    navigate("/");
                  }}
                >
                  ❌ Cancelar
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ÉXITO */}
        {pagado && (
          <div className="pago-exito">
            <h3>✅ Pago aprobado</h3>
            <p>Redirigiendo al inicio...</p>
          </div>
        )}

      </div>
    </div>
  );
}