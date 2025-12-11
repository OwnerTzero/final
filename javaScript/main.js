// main.js
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== CARGAR CARRITO AL INICIAR ==========
    if (carrito.length > 0) {
        actualizarCarrito();
    }
    
    // ========== ABRIR MODAL DE PRODUCTO ==========
    document.querySelectorAll('.btn-ver-opciones').forEach(btn => {
        btn.addEventListener('click', function() {
            const productoId = this.dataset.producto;
            abrirModalProducto(productoId);
        });
    });
    
    // ========== CALCULAR PRECIO AL SELECCIONAR PRESENTACIÓN ==========
    document.querySelectorAll('input[name="presentacion"]').forEach(radio => {
        radio.addEventListener('change', calcularPrecioModal);
    });
    
    // ========== BOTONES + Y - PARA CANTIDAD ==========
    document.querySelectorAll('.btn-mas, .btn-menos').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.getElementById('modal-cantidad');
            let cantidad = parseInt(input.value);
            
            if (this.classList.contains('btn-mas')) {
                cantidad++;
            } else if (cantidad > 1) {
                cantidad--;
            }
            
            input.value = cantidad;
            calcularPrecioModal();
        });
    });
    
    // ========== AGREGAR AL CARRITO ==========
    document.querySelector('.btn-agregar-carrito').addEventListener('click', function() {
        const presentacion = document.querySelector('input[name="presentacion"]:checked');
        const cantidad = parseInt(document.getElementById('modal-cantidad').value);
        
        if (!presentacion) {
            alert('Por favor selecciona una presentación');
            return;
        }
        
        const item = {
            id: productoActual,
            nombre: productos[productoActual].nombre,
            presentacion: presentacion.value,
            precio: parseFloat(presentacion.dataset.precio),
            cantidad: cantidad,
            total: parseFloat(presentacion.dataset.precio) * cantidad
        };
        
        carrito.push(item);
        actualizarCarrito();
        cerrarModal('modal-producto');
        alert('Producto agregado al carrito');
    });
    
    // ========== COMPRAR AHORA ==========
    document.querySelector('.btn-comprar-ya').addEventListener('click', function() {
        const presentacion = document.querySelector('input[name="presentacion"]:checked');
        const cantidad = parseInt(document.getElementById('modal-cantidad').value);
        
        if (!presentacion) {
            alert('Por favor selecciona una presentación');
            return;
        }
        
        const productoCompraDirecta = {
            id: productoActual,
            nombre: productos[productoActual].nombre,
            presentacion: presentacion.value,
            precio: parseFloat(presentacion.dataset.precio),
            cantidad: cantidad,
            total: parseFloat(presentacion.dataset.precio) * cantidad
        };
        
        window.compraDirecta = [productoCompraDirecta];
        cerrarModal('modal-producto');
        mostrarResumenCheckout(true);
        document.getElementById('modal-checkout').style.display = 'block';
    });
    
    // ========== BOTÓN FINALIZAR COMPRA ==========
    document.querySelector('.btn-finalizar').addEventListener('click', function() {
        if (carrito.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        
        mostrarResumenCheckout();
        cerrarModal('modal-carrito');
        document.getElementById('modal-checkout').style.display = 'block';
    });
    
    // ========== ENVIAR PEDIDO ==========
    document.getElementById('form-checkout').addEventListener('submit', procesarCheckout);
    
    // ========== VACIAR CARRITO ==========
    document.querySelector('.btn-vaciar').addEventListener('click', vaciarCarrito);
    
    // ========== BOTÓN DEL CARRITO ==========
    document.getElementById('btn-carrito').addEventListener('click', function() {
        document.getElementById('modal-carrito').style.display = 'block';
    });
    
    // ========== CERRAR MODALES ==========
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
    
    // ========== CERRAR MODAL DE CONFIRMACIÓN ==========
    document.getElementById('btn-cerrar-confirmacion').addEventListener('click', function() {
        document.getElementById('modal-confirmacion').style.display = 'none';
    });
    
    document.getElementById('modal-confirmacion').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
        }
    });
    
});