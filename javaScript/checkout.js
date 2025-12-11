// checkout.js

function mostrarResumenCheckout(esCompraDirecta = false) {
    const resumenItems = document.getElementById('resumen-items');
    resumenItems.innerHTML = '';
    
    const itemsAMostrar = esCompraDirecta ? window.compraDirecta : carrito;
    
    let subtotal = 0;
    itemsAMostrar.forEach((item) => {
        subtotal += item.total;
        resumenItems.innerHTML += `
            <div class="resumen-item">
                <div class="resumen-item-nombre">${item.nombre}</div>
                <div class="resumen-item-detalles">${item.presentacion} x ${item.cantidad}</div>
                <div class="resumen-item-precio">S/ ${item.total.toFixed(2)}</div>
            </div>
        `;
    });
    
    document.getElementById('total-checkout').textContent = subtotal.toFixed(2);
}

function procesarCheckout(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('checkout-nombre').value.trim();
    const telefono = document.getElementById('checkout-telefono').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const direccion = document.getElementById('checkout-direccion').value.trim();
    const notas = document.getElementById('checkout-notas').value.trim();
    
    if (!nombre || !telefono || !direccion) {
        alert('Por favor completa todos los campos obligatorios (*)');
        return;
    }
    
    const itemsAProcesar = window.compraDirecta || carrito;
    
    if (itemsAProcesar.length === 0) {
        alert('No hay productos para procesar');
        return;
    }
    
    // Generar mensaje para WhatsApp
    let mensaje = `*NUEVO PEDIDO - LA FIORENTINA*\n\n`;
    mensaje += `*DATOS DEL CLIENTE*\n`;
    mensaje += ` *Nombre:* ${nombre}\n`;
    mensaje += ` *Teléfono:* ${telefono}\n`;
    if (email) {
        mensaje += ` *Email:* ${email}\n`;
    }
    mensaje += ` *Dirección:* ${direccion}\n`;
    if (notas) {
        mensaje += ` *Notas:* ${notas}\n`;
    }
    mensaje += `\n*DETALLE DEL PEDIDO*\n`;
    mensaje += `━━━━━━━━━━━━━━━━\n`;
    
    let subtotal = 0;
    itemsAProcesar.forEach((item, index) => {
        mensaje += `\n*${index + 1}. ${item.nombre}*\n`;
        mensaje += `   • Presentación: ${item.presentacion}\n`;
        mensaje += `   • Cantidad: ${item.cantidad}\n`;
        mensaje += `   • Precio: S/ ${item.total.toFixed(2)}\n`;
        subtotal += item.total;
    });
    
    mensaje += `\n━━━━━━━━━━━━━━━━\n`;
    mensaje += `* TOTAL: S/ ${subtotal.toFixed(2)}*\n\n`;
    mensaje += `_Pedido generado desde la web_`;
    
    const numeroWhatsApp = '51972063218';
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    
    window.open(url, '_blank');
    
    if (window.compraDirecta) {
        window.compraDirecta = null;
    } else {
        carrito = [];
        localStorage.removeItem('carrito');
        actualizarCarrito();
    }
    
    cerrarModal('modal-checkout');
    document.getElementById('form-checkout').reset();
    document.getElementById('modal-confirmacion').style.display = 'flex';
    
    setTimeout(() => {
        document.getElementById('modal-confirmacion').style.display = 'none';
    }, 5000);
}