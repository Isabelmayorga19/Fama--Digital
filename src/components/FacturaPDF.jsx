import jsPDF from "jspdf";

export default function generarFacturaPDF(factura) {
  const doc = new jsPDF();

  const colorRojo = [139, 0, 0];
  const colorRojoClaro = [220, 38, 38];
  const colorGris = [80, 80, 80];
  const colorBorde = [230, 230, 230];

  const fechaTexto =
    factura.fecha || new Date().toLocaleDateString("es-CO");

  
  doc.setFillColor(...colorRojo);
  doc.roundedRect(10, 10, 190, 28, 6, 6, "F");

  
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("CÁRNICOS SAMUEL", 20, 24);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Factura de compra", 20, 31);

  
  doc.setTextColor(...colorGris);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Datos de la factura", 14, 50);

  doc.setDrawColor(...colorBorde);
  doc.line(14, 53, 196, 53);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Número: ${factura.numero || "N/A"}`, 14, 62);
  doc.text(`Cliente: ${factura.cliente || "Cliente General"}`, 14, 70);
  doc.text(`Fecha: ${fechaTexto}`, 14, 78);

 
  let y = 94;

  doc.setFillColor(...colorRojoClaro);
  doc.roundedRect(14, y, 182, 10, 3, 3, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Producto", 18, y + 7);
  doc.text("Cant.", 110, y + 7);
  doc.text("Precio", 135, y + 7);
  doc.text("Subtotal", 165, y + 7);

  y += 16;

  
  doc.setTextColor(...colorGris);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  (factura.items || []).forEach((item, index) => {
    const cantidad = Number(item.cantidad || 0);
    const precio = Number(item.precio || 0);
    const subtotal = cantidad * precio;

    
    if (y > 260) {
      doc.addPage();
      y = 20;

      doc.setFillColor(...colorRojoClaro);
      doc.roundedRect(14, y, 182, 10, 3, 3, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.text("Producto", 18, y + 7);
      doc.text("Cant.", 110, y + 7);
      doc.text("Precio", 135, y + 7);
      doc.text("Subtotal", 165, y + 7);

      y += 16;
      doc.setTextColor(...colorGris);
      doc.setFont("helvetica", "normal");
    }

    
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.roundedRect(14, y - 5, 182, 10, 2, 2, "F");
    }

    const nombre = String(item.nombre || "").slice(0, 38);

    doc.text(nombre, 18, y);
    doc.text(String(cantidad), 112, y);
    doc.text(`$${precio.toLocaleString("es-CO")}`, 135, y);
    doc.text(`$${subtotal.toLocaleString("es-CO")}`, 165, y);

    y += 12;
  });

  
  y += 4;
  doc.setDrawColor(...colorBorde);
  doc.line(14, y, 196, y);

  y += 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...colorRojo);
  doc.text("TOTAL PAGADO:", 120, y);
  doc.text(`$${Number(factura.total || 0).toLocaleString("es-CO")}`, 165, y);

  
  y += 20;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...colorGris);
  doc.text("Gracias por su compra.", 14, y);
  doc.text("Cárnicos Samuel - Calidad, frescura y sabor.", 14, y + 7);

  
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text("Documento generado automáticamente por el sistema.", 14, 285);

  
  doc.save(`factura-${factura.numero || "compra"}.pdf`);
}