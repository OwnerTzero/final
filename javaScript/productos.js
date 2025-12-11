// Base de datos de productos
const productos = {
    blueberry: {
        nombre: "Helado Blueberry (arándano y frambuesa)",
        imagen: "h-blueberry(arandano y frambuesa).webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    capuccino: {
        nombre: "Helado Capuccino",
        imagen: "h-capuccino.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    chocolate: {
        nombre: "Helado de Chocolate",
        imagen: "h-chocolate.jpeg",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    coco: {
        nombre: "Helado de Coco",
        imagen: "h-coco.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    cocomango: {
        nombre: "Helado de Cocomango",
        imagen: "h-cocomango.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    fresa: {
        nombre: "Helado de Fresa",
        imagen: "h-fresa.jpg",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    bosque: {
        nombre: "Helado de Frutos del Bosque",
        imagen: "h-frutos-del-bosque(Frutos-Rojos).webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    lucuma: {
        nombre: "Helado de Lúcuma",
        imagen: "h-lucuma.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    menta: {
        nombre: "Helado de Menta Granizada",
        imagen: "h-menta-Granizada.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    pistacho: {
        nombre: "Helado de Pistacho",
        imagen: "h-pistacho.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    queso: {
        nombre: "Queso Helado",
        imagen: "h-queso-helado.webp",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    },
    vainilla: {
        nombre: "Helado de Vainilla",
        imagen: "h-vainilla.jpg",
        precios: {
            "1-bola": 6.5,
            "2-bolas": 10,
            "3-bolas": 14,
            "1/2-litro": 30,
            "1-litro": 45
        }
    }
};

// Función para obtener la ruta correcta según dónde estés
function obtenerRutaImagen(nombreArchivo) {
    // Detecta si estamos en el index o en una subpágina
    const estamosEnRaiz = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    
    if (estamosEnRaiz) {
        return `productos/helados/${nombreArchivo}`;
    } else {
        return `../productos/helados/${nombreArchivo}`;
    }
}
