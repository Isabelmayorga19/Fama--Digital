import { createContext, useContext, useState } from "react";

const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  
  const agregarProducto = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.id === producto.id);
      const stock = producto.stock ?? 0;

      
      if (existente) {
        if (existente.cantidad + 1 > stock) {
          alert(`No hay más stock de ${producto.nombre}`);
          return prev;
        }

        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }

      
      if (stock <= 0) {
        alert(`Producto agotado: ${producto.nombre}`);
        return prev;
      }

      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarProducto = (id) => {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  };

  
  const aumentarCantidad = (id) => {
    setCarrito((prev) => {
      const item = prev.find((p) => p.id === id);
      if (!item) return prev;

      const stock = item.stock ?? 0;
      if (item.cantidad + 1 > stock) {
        alert(`No hay más stock de ${item.nombre}`);
        return prev;
      }

      return prev.map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      );
    });
  };

 
  const disminuirCantidad = (id) => {
    setCarrito((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p))
        .filter((p) => p.cantidad > 0)
    );
  };

  const vaciarCarrito = () => setCarrito([]);

  
  const total = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        aumentarCantidad,
        disminuirCantidad,
        vaciarCarrito,
        total,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};