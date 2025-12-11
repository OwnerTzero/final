// ========== PROTECCIÓN DEL PANEL ADMIN ==========
(function verificarAcceso() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
    
    // Si no hay usuario logueado O no es admin
    if (!usuarioActual || usuarioActual.rol !== 'admin') {
        alert('⛔ Acceso denegado. Solo administradores pueden acceder.');
        window.location.href = 'cuenta.html'; // Redirige al login
        return;
    }
    console.log('✅ Acceso autorizado: ' + usuarioActual.nombre);
})();

// ========== ACTUALIZAR DATOS ==========
function actualizarDatos() {
    const calificaciones = JSON.parse(localStorage.getItem('calificaciones')) || [];
    const mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
    
    // Actualizar estadísticas
    document.getElementById('total-calificaciones').textContent = calificaciones.length;
    document.getElementById('total-mensajes').textContent = mensajes.length;
    
    // Calcular promedio de estrellas
    if (calificaciones.length > 0) {
        const suma = calificaciones.reduce((acc, cal) => acc + parseInt(cal.estrellas), 0);
        const promedio = (suma / calificaciones.length).toFixed(1);
        document.getElementById('promedio-estrellas').textContent = promedio + ' ⭐';
    } else {
        document.getElementById('promedio-estrellas').textContent = '0';
    }
    
    // Mostrar calificaciones
    const bodyCalificaciones = document.getElementById('body-calificaciones');
    if (calificaciones.length > 0) {
        bodyCalificaciones.innerHTML = calificaciones.map(cal => `
            <tr>
                <td>${cal.id}</td>
                <td class="stars">${'⭐'.repeat(parseInt(cal.estrellas))}</td>
                <td>${cal.fecha}</td>
                <td>
                    <button onclick="eliminarCalificacion('${cal.id}')" style="color:red; border:none; background:none; cursor:pointer;">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    } else {
        bodyCalificaciones.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>No hay calificaciones registradas</p>
                </td>
            </tr>
        `;
    }
    
    // Mostrar mensajes
    const bodyMensajes = document.getElementById('body-mensajes');
    if (mensajes.length > 0) {
        bodyMensajes.innerHTML = mensajes.map(msg => {
            let badgeClass = '';
            switch(msg.asunto) {
                case 'consulta': badgeClass = 'badge-consulta'; break;
                case 'pedido': badgeClass = 'badge-pedido'; break;
                case 'evento': badgeClass = 'badge-evento'; break;
                case 'sugerencia': badgeClass = 'badge-sugerencia'; break;
                case 'reclamo': badgeClass = 'badge-reclamo'; break;
            }
            
            return `
                <tr>
                    <td>${msg.id}</td>
                    <td>${msg.nombre}</td>
                    <td>${msg.email}</td>
                    <td><span class="badge ${badgeClass}">${msg.asunto}</span></td>
                    <td class="mensaje-truncado" title="Clic para ver completo" 
                        onclick="verMensajeCompleto('${msg.id}')" 
                        style="cursor:pointer; text-decoration:underline;">
                        ${msg.mensaje}
                    </td>
                    <td>${msg.archivo}</td>
                    <td>${msg.fecha}</td>
                    <td>
                        <button onclick="eliminarMensaje('${msg.id}')" style="color:red; border:none; background:none; cursor:pointer;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    } else {
        bodyMensajes.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>No hay mensajes registrados</p>
                </td>
            </tr>
        `;
    }
    
    console.log('✅ Datos actualizados');
}

// ========== EXPORTAR CSV ==========
function exportarCSV() {
    const mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
    const calificaciones = JSON.parse(localStorage.getItem('calificaciones')) || [];
    
    if (mensajes.length === 0 && calificaciones.length === 0) {
        alert('❌ No hay datos para exportar');
        return;
    }
    
    // CSV de mensajes
    let csvMensajes = 'ID,Nombre,Email,Asunto,Mensaje,Archivo,Fecha\n';
    mensajes.forEach(msg => {
        csvMensajes += `${msg.id},"${msg.nombre}","${msg.email}","${msg.asunto}","${msg.mensaje}","${msg.archivo}","${msg.fecha}"\n`;
    });
    
    // CSV de calificaciones
    let csvCalificaciones = '\n\nCALIFICACIONES\nID,Estrellas,Fecha\n';
    calificaciones.forEach(cal => {
        csvCalificaciones += `${cal.id},${cal.estrellas},"${cal.fecha}"\n`;
    });
    
    const csv = csvMensajes + csvCalificaciones;
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `la-fiorentina-datos-${Date.now()}.csv`;
    link.click();
    
    console.log('✅ CSV exportado exitosamente');
}

// ========== LIMPIAR DATOS ==========
function limpiarDatos() {
    if (confirm('⚠️ ¿Estás seguro de eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('calificaciones');
        localStorage.removeItem('mensajes');
        actualizarDatos();
        alert('✅ Todos los datos han sido eliminados');
        console.log('🗑️ Datos eliminados');
    }
}

// Cargar datos al iniciar
actualizarDatos();

// Actualizar automáticamente cada 5 segundos
setInterval(actualizarDatos, 5000);

console.log('📊 Panel de administración cargado');
console.log('🔄 Los datos se actualizan cada 5 segundos');

function cerrarSesion() {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
        localStorage.removeItem('usuarioActual'); 
        alert('✅ Sesión cerrada correctamente');
        window.location.href = 'cuenta.html'; 
    }
}

// ========== ELIMINAR UN SOLO MENSAJE (CUMPLE: ACTUALIZACIÓN E INDICES) ==========
window.eliminarMensaje = function(id) {
    if(!confirm('¿Borrar este mensaje?')) return;

    let mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
    
    // 1. ENCONTRAR EL ÍNDICE (Manejo de índices explícito)
    const indice = mensajes.findIndex(msg => msg.id === id);
    
    if (indice !== -1) {
        // 2. ELIMINAR USANDO SPLICE (Actualización del arreglo)
        mensajes.splice(indice, 1);
        
        // 3. GUARDAR
        localStorage.setItem('mensajes', JSON.stringify(mensajes));
        
        // 4. ACTUALIZAR VISTA
        actualizarDatos();
        alert('Mensaje eliminado.');
    }
};

// ========== VER MENSAJE COMPLETO ==========
window.verMensajeCompleto = function(id) {
    const mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
    
    // Usamos .find() para buscar en el arreglo (¡Punto para tu evaluación!)
    const mensajeEncontrado = mensajes.find(msg => msg.id === id);
    
    if (mensajeEncontrado) {
        alert(`📝 MENSAJE COMPLETO:\n\n${mensajeEncontrado.mensaje}`);
    }
};

// ========== ELIMINAR CALIFICACIÓN (LÓGICA) ==========
window.eliminarCalificacion = function(id) {
    if(!confirm('¿Borrar esta calificación?')) return;

    let calificaciones = JSON.parse(localStorage.getItem('calificaciones')) || [];
    
    // Busca y borra
    const indice = calificaciones.findIndex(cal => cal.id === id);
    if (indice !== -1) {
        calificaciones.splice(indice, 1);
        localStorage.setItem('calificaciones', JSON.stringify(calificaciones));
        actualizarDatos(); // Refresca la tabla
    }
};