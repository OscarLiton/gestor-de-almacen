// utils.js - Funciones utilitarias para exportar asignaciones

// Exporta un array de asignaciones a un archivo Excel
function exportarAsignacionesExcel(asignaciones, nombreArchivo = "asignaciones.xlsx") {
    if (!asignaciones || !asignaciones.length) {
        alert('No hay asignaciones');
        return;
    }
    const ws_data = [['Receptor', 'Herramienta', 'Cantidad']];
    asignaciones.forEach(a => ws_data.push([a.receptorLogin, a.herramienta, a.cantidad]));
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Asignaciones");
    XLSX.writeFile(wb, nombreArchivo);
}

// Exporta un array de asignaciones a un archivo PDF (para todos los receptores)
function exportarAsignacionesPDF(asignaciones, nombreArchivo = "asignaciones.pdf", titulo = "Herramientas asignadas") {
    if (!asignaciones || !asignaciones.length) {
        alert('No hay asignaciones');
        return;
    }
    const doc = new jspdf.jsPDF();
    doc.text(titulo, 10, 10);
    let y = 22;
    asignaciones.forEach(a => {
        doc.text(`${a.receptorLogin} - ${a.herramienta} : ${a.cantidad}`, 10, y);
        y += 8;
        if (y > 270) {
            doc.addPage();
            y = 22;
        }
    });
    doc.save(nombreArchivo);
}

// Exporta un array de asignaciones de un receptor a un PDF personalizado
function exportarAsignacionesPDFReceptor(asignaciones, receptorLogin, nombreArchivo = null) {
    if (!receptorLogin) {
        alert('Selecciona un receptor');
        return;
    }
    if (!asignaciones || !asignaciones.length) {
        alert('Ese receptor no tiene herramientas asignadas');
        return;
    }
    const nombre = nombreArchivo || `receptor_${receptorLogin}.pdf`;
    const doc = new jspdf.jsPDF();
    doc.text(`Herramientas de ${receptorLogin}`, 10, 10);
    let y = 22;
    asignaciones.forEach(a => {
        doc.text(`${a.herramienta} : ${a.cantidad}`, 10, y);
        y += 8;
        if (y > 270) {
            doc.addPage();
            y = 22;
        }
    });
    doc.save(nombre);
}