// carrito.js

// Carrito - Cargar desde localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function actualizarCarrito() {
    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar contador
    document.getElementById('carrito-count').textContent = carrito.length;
    
    // Actualizar contenido del carrito
    const carritoItems = document.getElementById('carrito-items');
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        document.getElementById('carrito-subtotal').textContent = '0.00';
        return;
    }
    
    let subtotal = 0;
    carrito.forEach((item, index) => {
        subtotal += item.total;
        carritoItems.innerHTML += `
            <div class="carrito-item">
                <div class="carrito-item-info">
                    <h4>${item.nombre}</h4>
                    <p>${item.presentacion} x ${item.cantidad}</p>
                    <p class="precio">S/ ${item.total.toFixed(2)}</p>
                </div>
                <button class="btn-eliminar" data-index="${index}">Eliminar</button>
            </div>
        `;
    });
    
    document.getElementById('carrito-subtotal').textContent = subtotal.toFixed(2);
    
    // Event listeners para botones eliminar
    document.querySelectorAll('.btn-eliminar').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            carrito.splice(index, 1);
            actualizarCarrito();
        });
    });
}

function vaciarCarrito() {
    if (carrito.length === 0) {
        alert('El carrito ya está vacío');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carrito = [];
        localStorage.removeItem('carrito');
        actualizarCarrito();
        alert('Carrito vaciado correctamente');
    }
}