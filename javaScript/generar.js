// ========== CONFIGURACIÓN DE PRODUCTOS ==========
const novedades = ['blueberry', 'bosque', 'capuccino'];

const todosLosHelados = [
    'blueberry', 'capuccino', 'chocolate', 'coco',
    'cocomango', 'fresa', 'bosque', 'lucuma',
    'menta', 'pistacho', 'queso', 'vainilla'
];

const contenedor = document.getElementById('contenedor-todos-helados');

// ========== FUNCIÓN PARA GENERAR HTML ==========
function generarHelados(arrayProductos) {
    let html = '';
    
    for (let i = 0; i < arrayProductos.length; i++) {
        const key = arrayProductos[i];
        const producto = productos[key];
        const rutaImagen = obtenerRutaImagen(producto.imagen);
        const precioMinimo = producto.precios["1-bola"];
        
        html += `
            <div class="helado card-item" data-producto="${key}">
                <img src="${rutaImagen}" alt="${producto.nombre}">
                <div class="cap">
                    <h3>${producto.nombre}</h3>
                    <p class="precio-desde">Desde S/ ${precioMinimo.toFixed(2)}</p>
                    <button class="btn-ver-opciones" data-producto="${key}">Ver opciones</button>
                </div>
            </div>
        `;
    }
    
    contenedor.innerHTML = html;
}

// ========== CARGAR NOVEDADES AL INICIO ==========
generarHelados(todosLosHelados);

// ========== EVENTOS DE LOS BOTONES ==========
const btnNovedades = document.querySelector('.btn-novedades');
const btnHelados = document.querySelector('.btn-helados');

btnNovedades.addEventListener('click', function() {
    // Generar solo novedades
    generarHelados(novedades);
    
    // Cambiar botón activo
    btnNovedades.classList.add('active');
    btnHelados.classList.remove('active');
    
    console.log('✅ Mostrando NOVEDADES (3 productos)');
});

btnHelados.addEventListener('click', function() {
    // Generar todos los helados
    generarHelados(todosLosHelados);
    
    // Cambiar botón activo
    btnHelados.classList.add('active');
    btnNovedades.classList.remove('active');
    
    console.log('✅ Mostrando TODOS LOS HELADOS (12 productos)');
});
