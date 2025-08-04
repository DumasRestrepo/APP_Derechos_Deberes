const app = document.getElementById('app');
let users = [];
let currentUser = null;

// Simulamos localStorage con variables en memoria
function getUsers() {
    return users;
}

function saveUsers() {
    // En un entorno real, esto guardaría en localStorage
    console.log('Usuarios guardados:', users);
}

function showLogin() {
    app.innerHTML = `
                <div class="container">
                    <div class="header">
                        <div class="logo">Clínica Medical Duarte</div>
                        <div class="subtitle">Portal del Paciente</div>
                    </div>
                    <h2>Iniciar Sesión</h2>
                    <div class="form-group">
                        <input type="text" id="docNumber" placeholder="Número de documento">
                    </div>
                    <div class="form-group">
                        <input type="password" id="password" placeholder="Contraseña">
                    </div>
                    <button class="btn-primary" onclick="login()">
                        <span id="loginText">Ingresar</span>
                    </button>
                    <div class="link-text">
                        <p>¿No tienes cuenta? <a href="#" onclick="showRegister()">Regístrate aquí</a></p>
                    </div>
                </div>
            `;
}

function showRegister() {
    app.innerHTML = `
                <div class="container">
                    <div class="header">
                        <div class="logo">Clínica Medical Duarte</div>
                        <div class="subtitle">Registro de Paciente</div>
                    </div>
                    <h2>Crear Cuenta</h2>
                    <div class="form-group">
                        <input type="text" id="fullName" placeholder="Nombre completo">
                    </div>
                    <div class="form-group">
                        <select id="docType">
                            <option value="">Tipo de documento</option>
                            <option value="CC">Cédula de Ciudadanía</option>
                            <option value="TI">Tarjeta de Identidad</option>
                            <option value="CE">Cédula de Extranjería</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <input type="text" id="docNumber" placeholder="Número de documento">
                    </div>
                    <div class="form-group">
                        <input type="email" id="email" placeholder="Correo electrónico">
                    </div>
                    <div class="form-group">
                        <input type="text" id="roomNumber" placeholder="Número de habitación">
                    </div>
                    <div class="form-group">
                        <input type="text" id="service" placeholder="Servicio recibido">
                    </div>
                    <div class="form-group">
                        <input type="password" id="password" placeholder="Crea una contraseña">
                    </div>
                    <button class="btn-primary" onclick="register()">
                        <span id="registerText">Registrarse</span>
                    </button>
                    <div class="link-text">
                        <p>¿Ya tienes cuenta? <a href="#" onclick="showLogin()">Inicia sesión</a></p>
                    </div>
                </div>
            `;
}

function login() {
    const doc = document.getElementById('docNumber').value;
    const pass = document.getElementById('password').value;
    const loginBtn = document.querySelector('.btn-primary');
    const loginText = document.getElementById('loginText');

    if (!doc || !pass) {
        showMessage('Por favor completa todos los campos', 'error');
        return;
    }

    loginText.innerHTML = '<div class="loading"></div>';
    loginBtn.disabled = true;

    setTimeout(() => {
        const user = users.find(u => u.docNumber === doc && u.password === pass);
        if (user) {
            currentUser = user;
            showDashboard();
        } else {
            showMessage('Credenciales inválidas. Por favor verifica tu información.', 'error');
            loginText.textContent = 'Ingresar';
            loginBtn.disabled = false;
        }
    }, 1000);
}

function register() {
    const fullName = document.getElementById('fullName').value;
    const docType = document.getElementById('docType').value;
    const docNumber = document.getElementById('docNumber').value;
    const email = document.getElementById('email').value;
    const roomNumber = document.getElementById('roomNumber').value;
    const service = document.getElementById('service').value;
    const password = document.getElementById('password').value;

    if (!fullName || !docType || !docNumber || !email || !roomNumber || !service || !password) {
        showMessage('Por favor completa todos los campos', 'error');
        return;
    }

    if (users.find(u => u.docNumber === docNumber)) {
        showMessage('Ya existe un usuario con este número de documento', 'error');
        return;
    }

    const registerBtn = document.querySelector('.btn-primary');
    const registerText = document.getElementById('registerText');

    registerText.innerHTML = '<div class="loading"></div>';
    registerBtn.disabled = true;

    setTimeout(() => {
        const user = {
            fullName,
            docType,
            docNumber,
            email,
            roomNumber,
            service,
            password,
            registrationDate: new Date().toISOString()
        };

        users.push(user);
        saveUsers();
        showMessage('¡Registro exitoso! Serás redirigido al login.', 'success');

        setTimeout(() => {
            showLogin();
        }, 2000);
    }, 1000);
}

function showDashboard() {
    app.innerHTML = `
                <div class="container">
                    <div class="welcome-message">
                        <div class="welcome-title">¡Bienvenido, ${currentUser.fullName}!</div>
                        <div class="welcome-subtitle">Accede a información sobre tus derechos y deberes</div>
                    </div>
                    
                    <div class="dashboard-grid">
                        <div class="dashboard-card" onclick="showRights()">
                            <div class="dashboard-icon rights-icon">⚖️</div>
                            <h3>Mis Derechos</h3>
                            <p>Conoce tus derechos como paciente</p>
                        </div>
                        
                        <div class="dashboard-card" onclick="showDuties()">
                            <div class="dashboard-icon duties-icon">📋</div>
                            <h3>Mis Deberes</h3>
                            <p>Revisa tus responsabilidades</p>
                        </div>
                        
                        <div class="dashboard-card" onclick="downloadUserData()">
                            <div class="dashboard-icon download-icon">📄</div>
                            <h3>Mi Información PDF</h3>
                            <p>Descargar mis datos y derechos</p>
                        </div>
                        
                        <div class="dashboard-card" onclick="logout()">
                            <div class="dashboard-icon logout-icon">🚪</div>
                            <h3>Cerrar Sesión</h3>
                            <p>Salir del portal</p>
                        </div>
                    </div>
                </div>
            `;
}

function showRights() {
    const derechos = [
        "Conocer todos los trámites administrativos y ser informado de todo lo relacionado con su atención",
        "Recibir atención que salvaguarde su dignidad personal y respete sus valores",
        "Respeto a su privacidad, confidencialidad de la información y contar con una historia clínica íntegra, veraz y legible",
        "Recibir un trato amable, cortés y humano por parte de todo el personal",
        "Conocer toda la información sobre la enfermedad, procedimientos y tratamientos",
        "Ser atendido por personal capacitado",
        "Recibir prescripción de medicamentos y explicación de vías de administración",
        "Aceptar o rechazar procedimientos dejando constancia escrita",
        "Recibir atención requerida de acuerdo a sus necesidades",
        "Servicio de Información y Atención al Usuario (SIAU)"
    ];

    app.innerHTML = `
                <div class="container" style="position: relative; padding-top: 4rem;">
                    <h2>🛡️ Derechos del Paciente</h2>
                    <div class="list-container">
                        ${derechos.map((d, index) => `
                            <div class="card rights-card" style="animation-delay: ${index * 0.1}s">
                                <strong>${index + 1}.</strong> ${d}
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn-secondary" onclick="showDashboard()">Volver al Dashboard</button>
                </div>
            `;
}

function showDuties() {
    const deberes = [
        "Mantener el buen orden y aseo en la institución y cumplir las normas y actuar de buena fe",
        "Exponer claramente su estado de salud y la causa de su visita",
        "Seguir las recomendaciones médicas",
        "No solicitar servicios con información engañosa",
        "Expresar la información que se solicita para prestar un buen servicio",
        "Informar de todo acto que afecte a la clínica",
        "Cumplir las citas y requerimientos del personal de salud",
        "Respetar al personal de salud y a los usuarios",
        "Brindar un trato amable y digno"
    ];

    app.innerHTML = `
                <div class="container" style="position: relative; padding-top: 4rem;">
                    <h2>📝 Deberes del Paciente</h2>
                    <div class="list-container">
                        ${deberes.map((d, index) => `
                            <div class="card duties-card" style="animation-delay: ${index * 0.1}s">
                                <strong>${index + 1}.</strong> ${d}
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn-secondary" onclick="showDashboard()">Volver al Dashboard</button>
                </div>
            `;
}

function downloadUserData() {
    const userData = {
        ...currentUser,
        downloadDate: new Date().toISOString(),
        note: "Datos descargados desde el portal Medical Duarte"
    };

    const data = JSON.stringify(userData, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paciente_${currentUser.docNumber}_${new Date().getTime()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showMessage('¡Información descargada exitosamente!', 'success');
}

function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        currentUser = null;
        showMessage('Sesión cerrada correctamente', 'success');
        setTimeout(showLogin, 1500);
    }
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.textContent = message;

    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);

    setTimeout(() => {
        messageDiv.remove();
    }, 4000);
}

// Inicializar la aplicación
showLogin();