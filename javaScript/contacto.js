// contacto.js - VERSIÓN COMPLETA
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== CALIFICACIÓN ==========
    const formCalificacion = document.getElementById('formCalificacion');
    
    if (formCalificacion) {
        formCalificacion.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const calificacion = document.querySelector('input[name="calificacion"]:checked');
            const mensaje = document.getElementById('mensaje-calificacion');
            
            // VALIDACIÓN
            if (!calificacion) {
                mensaje.textContent = 'Por favor selecciona una calificación';
                mensaje.className = 'mensaje-calificacion error';
                return;
            }
            
            // CAPTURAR DATOS
            const calificacionData = {
                estrellas: calificacion.value,
                fecha: new Date().toLocaleString('es-PE'),
                id: 'E' + (Math.floor(Math.random() * 9000) + 1000)
            };
            
            // PROCESAR: Guardar en localStorage
            let calificaciones = JSON.parse(localStorage.getItem('calificaciones')) || [];
            calificaciones.push(calificacionData);
            localStorage.setItem('calificaciones', JSON.stringify(calificaciones));
            
            // MOSTRAR información capturada
            console.log('✅ CALIFICACIÓN CAPTURADA:', calificacionData);
            console.log('📊 Total de calificaciones:', calificaciones.length);
            
            // INTERACCIÓN con el usuario
            mensaje.textContent = `¡Gracias por tu calificación de ${calificacion.value} estrellas! (Guardada exitosamente)`;
            mensaje.className = 'mensaje-calificacion success';
            
            formCalificacion.reset();
            
            setTimeout(() => {
                mensaje.style.display = 'none';
            }, 3000);
        });
    }
    
    // ========== FORMULARIO DE CONTACTO ==========
    const formContacto = document.getElementById('formContacto');
    
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // CAPTURAR DATOS
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const asunto = document.getElementById('asunto').value;
            const mensajeTexto = document.getElementById('mensaje').value.trim();
            const archivo = document.getElementById('archivo').files[0];
            const mensajeElement = document.getElementById('mensaje-form');
            
            // VALIDACIÓN de campos obligatorios
            if (!nombre || !email || !asunto || !mensajeTexto) {
                mensajeElement.textContent = '❌ Por favor completa todos los campos obligatorios';
                mensajeElement.className = 'mensaje-form error';
                return;
            }
            
            // VALIDACIÓN de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                mensajeElement.textContent = '❌ Por favor ingresa un email válido';
                mensajeElement.className = 'mensaje-form error';
                return;
            }
            
            // PROCESAR: Crear objeto con los datos
            const contactoData = {
                id: 'C' + (Math.floor(Math.random() * 9000) + 1000),
                nombre: nombre,
                email: email,
                asunto: asunto,
                mensaje: mensajeTexto,
                archivo: archivo ? archivo.name : 'Sin archivo',
                fecha: new Date().toLocaleString('es-PE')
            };
            
            // PROCESAR: Guardar en localStorage
            let mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
            mensajes.push(contactoData);
            localStorage.setItem('mensajes', JSON.stringify(mensajes));
            
            // MOSTRAR información capturada en consola
            console.log('✅ MENSAJE CAPTURADO:', contactoData);
            console.log('📊 Total de mensajes guardados:', mensajes.length);
            console.table(contactoData);
            
            // MOSTRAR resumen al usuario
            mostrarResumenEnviado(contactoData);
            
            // INTERACCIÓN con el usuario
            mensajeElement.textContent = `✅ ¡Mensaje enviado exitosamente! ID: ${contactoData.id}`;
            mensajeElement.className = 'mensaje-form success';
            
            formContacto.reset();
            
            setTimeout(() => {
                mensajeElement.style.display = 'none';
            }, 5000);
        });
    }
    
});

// ========== FUNCIÓN PARA MOSTRAR RESUMEN ==========
function mostrarResumenEnviado(datos) {
    const resumen = `
╔════════════════════════════════════════╗
║   📧 DATOS CAPTURADOS Y PROCESADOS    ║
╚════════════════════════════════════════╝

📋 ID: ${datos.id}
👤 Nombre: ${datos.nombre}
📧 Email: ${datos.email}
📝 Asunto: ${datos.asunto}
💬 Mensaje: ${datos.mensaje.substring(0, 50)}...
📎 Archivo: ${datos.archivo}
📅 Fecha: ${datos.fecha}

✅ Información guardada exitosamente en localStorage
    `;
    
    console.log(resumen);
}

// ========== FUNCIONES PARA VER DATOS GUARDADOS ==========
function verCalificaciones() {
    const calificaciones = JSON.parse(localStorage.getItem('calificaciones')) || [];
    console.log('═══════════════════════════════════');
    console.log('📊 CALIFICACIONES GUARDADAS:');
    console.log('═══════════════════════════════════');
    console.table(calificaciones);
    console.log(`Total: ${calificaciones.length} calificaciones`);
    return calificaciones;
}

function verMensajes() {
    const mensajes = JSON.parse(localStorage.getItem('mensajes')) || [];
    console.log('═══════════════════════════════════');
    console.log('📧 MENSAJES DE CONTACTO GUARDADOS:');
    console.log('═══════════════════════════════════');
    console.table(mensajes);
    console.log(`Total: ${mensajes.length} mensajes`);
    return mensajes;
}

function verTodosLosDatos() {
    console.clear();
    console.log('═════════════════════════════════════════════');
    console.log('📊 RESUMEN COMPLETO DE DATOS CAPTURADOS');
    console.log('═════════════════════════════════════════════');
    verCalificaciones();
    console.log('\n');
    verMensajes();
}

function limpiarDatos() {
    if (confirm('¿Estás seguro de eliminar todos los datos guardados?')) {
        localStorage.removeItem('calificaciones');
        localStorage.removeItem('mensajes');
        console.log('✅ Todos los datos han sido eliminados');
    }
}

// ========== INSTRUCCIONES ==========
console.log(`
╔═══════════════════════════════════════════════════════╗
║  📚 FUNCIONES DISPONIBLES EN LA CONSOLA              ║
╠═══════════════════════════════════════════════════════╣
║  verCalificaciones()  - Ver todas las calificaciones ║
║  verMensajes()        - Ver todos los mensajes       ║
║  verTodosLosDatos()   - Ver todo junto               ║
║  limpiarDatos()       - Eliminar todos los datos     ║
╚═══════════════════════════════════════════════════════╝
`);