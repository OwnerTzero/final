// modal.js

let productoActual = null;

function abrirModalProducto(productoId) {
    productoActual = productoId;
    const producto = productos[productoId];
    
    if (!producto) {
        console.error('Producto no encontrado:', productoId);
        return;
    }
    
    document.getElementById('modal-titulo').textContent = producto.nombre;
    // Usa la función para obtener la ruta correcta
    document.getElementById('modal-imagen').src = obtenerRutaImagen(producto.imagen);
    document.getElementById('modal-imagen').alt = producto.nombre;
    
    // Resetear valores
    document.getElementById('modal-cantidad').value = 1;
    document.querySelectorAll('input[name="presentacion"]').forEach(radio => {
        radio.checked = false;
    });
    document.getElementById('precio-total').textContent = '0.00';
    
    // Mostrar modal
    document.getElementById('modal-producto').style.display = 'block';
}

function calcularPrecioModal() {
    const presentacionSeleccionada = document.querySelector('input[name="presentacion"]:checked');
    if (presentacionSeleccionada) {
        const precio = parseFloat(presentacionSeleccionada.dataset.precio);
        const cantidad = parseInt(document.getElementById('modal-cantidad').value);
        const total = precio * cantidad;
        document.getElementById('precio-total').textContent = total.toFixed(2);
    }
}

function cerrarModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}