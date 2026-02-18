let form = document.getElementById('form');
let usuario = document.getElementById("usuario");
let mensaje = document.getElementById("mensaje");
let password = document.getElementById("password");
let pwdMensaje = document.getElementById("pwdMensaje");
let pwdCounter = document.getElementById("pwdCounter");
let pwdStrength = document.getElementById("pwdStrength");
let togglePwd = document.getElementById("togglePwd");
let generalFeedback = document.getElementById("generalFeedback");
let attemptsInfo = document.getElementById("attemptsInfo");
let submitBtn = document.getElementById("submitBtn");

let failedAttempts = 0;
const LOCK_TIME = 30000;

// --- VALIDACIÓN USUARIO (Permite letras, números, puntos, guiones y guion bajo) ---
usuario.addEventListener("input", function () {
    // Actualizado: Incluye el guion bajo _ dentro de los corchetes
    this.value = this.value.replace(/[^a-zA-Z0-9._-]/g, '');
    let valor = this.value;

    if (valor === "") {
        this.style.border = "2px solid red";
        mensaje.textContent = "Campo obligatorio";
        mensaje.style.color = "red";
    } else if (valor.length < 3) {
        this.style.border = "2px solid red";
        mensaje.textContent = "Mínimo 3 caracteres";
        mensaje.style.color = "red";
    } else {
        this.style.border = "2px solid green";
        mensaje.textContent = "Usuario válido";
        mensaje.style.color = "green";
    }
});

// --- MOSTRAR / OCULTAR ---
togglePwd.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        this.textContent = "Ocultar";
    } else {
        password.type = "password";
        this.textContent = "Mostrar";
    }
});

// --- FORTALEZA Y CONTADOR ---
password.addEventListener("input", function () {
    let val = this.value;
    pwdCounter.textContent = val.length + " / 10";

    let tieneNumero = /[0-9]/.test(val);
    let tieneEspecial = /[^A-Za-z0-9]/.test(val);

    if (val.length >= 10 && tieneNumero && tieneEspecial) {
        this.style.border = "2px solid green";
        pwdMensaje.textContent = "Contraseña válida";
        pwdMensaje.style.color = "green";
        pwdStrength.textContent = "Fuerza: Fuerte";
        pwdStrength.style.color = "green";
    } else {
        this.style.border = "2px solid red";
        pwdMensaje.textContent = "Faltan requisitos (10+ caracteres, número y especial)";
        pwdMensaje.style.color = "red";
        pwdStrength.textContent = "Fuerza: Débil";
        pwdStrength.style.color = "red";
    }
});

// --- ENVÍO DEL FORMULARIO ---
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Re-validación de Usuario al enviar (Incluyendo el _)
    let userVal = usuario.value;
    let userOk = /^[a-zA-Z0-9._-]{3,}$/.test(userVal);

    // Re-validación de Password al enviar
    let pwdVal = password.value;
    let pwdOk = pwdVal.length >= 10 && /[0-9]/.test(pwdVal) && /[^A-Za-z0-9]/.test(pwdVal);

    if (userOk && pwdOk) {
        generalFeedback.textContent = "¡Formulario enviado correctamente!";
        generalFeedback.style.color = "green";
        failedAttempts = 0;
        form.reset();
        
        // Reset de estilos (Manteniendo bordes limpios tras éxito)
        usuario.style.border = "";
        password.style.border = "";
        mensaje.textContent = "";
        pwdMensaje.textContent = "";
        pwdCounter.textContent = "0 / 10";
        pwdStrength.textContent = "";
    } else {
        failedAttempts++;
        generalFeedback.textContent = "Error: Verifica los datos ingresados.";
        generalFeedback.style.color = "red";
        attemptsInfo.textContent = "Intentos fallidos: " + failedAttempts + " / 3";

        if (failedAttempts >= 3) {
            // Bloqueo total
            usuario.disabled = true;
            password.disabled = true;
            submitBtn.disabled = true;
            
            attemptsInfo.textContent = "Formulario bloqueado por 30 segundos.";
            
            setTimeout(function() {
                usuario.disabled = false;
                password.disabled = false;
                submitBtn.disabled = false;
                failedAttempts = 0;
                attemptsInfo.textContent = "";
                generalFeedback.textContent = "";
            }, LOCK_TIME);
        }
    }
});