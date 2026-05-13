import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../admin.css";

export default function AdminLogin() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const navigate = useNavigate();

  const iniciarSesion = (e) => {
    e.preventDefault();

    if (usuario === "admin" && clave === "123456") {
      localStorage.setItem("adminAuth", "true");
      navigate("/admin/dashboard");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card-new" onSubmit={iniciarSesion}>
        <h1 className="login-title-new">ADMIN · CÁRNICOS</h1>

        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="login-input-new w-full mb-3"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="login-input-new w-full mb-3"
        />

        <button type="submit" className="login-btn-new w-full">
          Ingresar
        </button>
      </form>
    </div>
  );
}