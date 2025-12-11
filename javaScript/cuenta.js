// cuenta.js - VERSIÓN CON SISTEMA DE ADMIN

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== CREAR ADMIN POR DEFECTO (solo primera vez) ==========
    inicializarAdminDefault();
    
    // ========== CAMBIAR ENTRE PESTAÑAS ==========
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // Quitar clase active de todos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Agregar clase active al seleccionado
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            // Limpiar mensajes
            clearMessages();
        });
    });
    
    // ========== LOGIN ==========
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        
        // Validaciones
        if (!email || !password) {
            showMessage('login-message', 'Por favor completa todos los campos', 'error');
            return;
        }
        
        if (!validarEmail(email)) {
            showMessage('login-message', 'El correo electrónico no es válido', 'error');
            return;
        }
        
        // Buscar usuario
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const usuario = usuarios.find(u => u.email === email && u.password === password);
        
        if (usuario) {
            showMessage('login-message', '¡Inicio de sesión exitoso! Bienvenido ' + usuario.nombre, 'success');
            
            // Guardar sesión
            localStorage.setItem('usuarioActual', JSON.stringify(usuario));
            
            // Redirigir según el rol
            setTimeout(() => {
                if (usuario.rol === 'admin') {
                    window.location.href = 'admins.html'; // 🔑 Redirige al panel admin
                } else {
                    window.location.href = 'index.html'; // 👤 Redirige a inicio
                }
            }, 1500);
        } else {
            showMessage('login-message', 'Correo o contraseña incorrectos', 'error');
        }
    });
    
    // ========== REGISTRO ==========
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value.trim();
        const passwordConfirm = document.getElementById('register-password-confirm').value.trim();
        
        // Validaciones
        if (!nombre || !email || !password || !passwordConfirm) {
            showMessage('register-message', 'Por favor completa todos los campos', 'error');
            return;
        }
        
        if (!validarEmail(email)) {
            showMessage('register-message', 'El correo electrónico no es válido', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('register-message', 'La contraseña debe tener mínimo 6 caracteres', 'error');
            return;
        }
        
        if (password !== passwordConfirm) {
            showMessage('register-message', 'Las contraseñas no coinciden', 'error');
            return;
        }
        
        // Guardar usuario en localStorage
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        
        // Verificar si el email ya existe
        if (usuarios.some(u => u.email === email)) {
            showMessage('register-message', 'Este correo ya está registrado', 'error');
            return;
        }
        
        // Crear nuevo usuario (por defecto es usuario normal)
        const nuevoUsuario = {
            nombre: nombre,
            email: email,
            password: password,
            rol: 'usuario', // 👤 Por defecto es usuario normal
            fechaRegistro: new Date().toISOString()
        };
        
        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        
        showMessage('register-message', '¡Cuenta creada exitosamente! Ahora puedes iniciar sesión', 'success');
        
        // Limpiar formulario
        document.getElementById('registerForm').reset();
        
        // Cambiar a pestaña de login después de 2 segundos
        setTimeout(() => {
            document.querySelector('.tab-btn[data-tab="login"]').click();
        }, 2000);
    });
    
});

// ========== FUNCIONES AUXILIARES ==========

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = message;
    messageElement.className = 'message ' + type;
    messageElement.style.display = 'block';
}

function clearMessages() {
    document.querySelectorAll('.message').forEach(msg => {
        msg.style.display = 'none';
        msg.textContent = '';
        msg.className = 'message';
    });
}

// ========== CREAR ADMIN POR DEFECTO ==========
function inicializarAdminDefault() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    // Verificar si ya existe un admin
    const adminExiste = usuarios.some(u => u.rol === 'admin');
    
    if (!adminExiste) {
        // Crear cuenta admin por defecto
        const adminDefault = {
            nombre: 'Administrador',
            email: 'admin@fiorentina.com',
            password: 'admin123',
            rol: 'admin',
            fechaRegistro: new Date().toISOString()
        };
        
        usuarios.push(adminDefault);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        
        console.log('✅ Cuenta admin creada:');
        console.log('📧 Email: admin@fiorentina.com');
        console.log('🔑 Contraseña: admin123');
    }
}