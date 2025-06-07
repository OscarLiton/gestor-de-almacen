function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    backupAuto();
}
function getStorage(key, defaultValue) {
    if (!localStorage.getItem(key)) return defaultValue;
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (e) { return defaultValue; }
}
function backupAuto() {
    const data = {
        inventario: getStorage("almacen_inventario", []),
        receptores: getStorage("almacen_receptores", []),
        asignaciones: getStorage("asignaciones_herramientas", [])
    };
    localStorage.setItem("backup_auto_amazonrme", JSON.stringify(data));
}
(function restauracionAutomaticaAlCargar() {
    const inv = getStorage("almacen_inventario", []);
    const rec = getStorage("almacen_receptores", []);
    const asig = getStorage("asignaciones_herramientas", []);
    if ((!inv || !inv.length) && (!rec || !rec.length) && (!asig || !asig.length)) {
        const bak = localStorage.getItem("backup_auto_amazonrme");
        if (bak) {
            if (confirm("No se encontraron datos. ¿Quieres restaurar el respaldo automático más reciente?")) {
                try {
                    const data = JSON.parse(bak);
                    if (Array.isArray(data.inventario)) setStorage("almacen_inventario", data.inventario);
                    if (Array.isArray(data.receptores)) setStorage("almacen_receptores", data.receptores);
                    if (Array.isArray(data.asignaciones)) setStorage("asignaciones_herramientas", data.asignaciones);
                    alert("Datos restaurados automáticamente.");
                    location.reload();
                } catch(e) { alert("No se pudo restaurar el respaldo automático."); }
            }
        }
    }
})();
function quitarAsignacionesDeHerramienta(nombreHerramienta) {
    let asig = getStorage("asignaciones_herramientas", []);
    asig = asig.filter(a => a.herramienta !== nombreHerramienta);
    setStorage("asignaciones_herramientas", asig);
}
function quitarAsignacionesDeReceptor(login) {
    let asig = getStorage("asignaciones_herramientas", []);
    asig = asig.filter(a => a.receptorLogin !== login);
    setStorage("asignaciones_herramientas", asig);
}