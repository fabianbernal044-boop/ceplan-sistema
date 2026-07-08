"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// login.ts
document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------
    // MOSTRAR TOAST DE SESIÓN EXPIRADA
    // -------------------------------------------------------
    // Definir función closeToast antes de usarla
    const closeToast = () => {
        const toast = document.getElementById('sessionTimeoutToast');
        if (!toast)
            return;
        // Ocultar con transición
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px) scale(0.95)';
        toast.style.pointerEvents = 'none';
        setTimeout(() => {
            toast.style.visibility = 'hidden';
        }, 350);
    };
    // Exponer closeToast globalmente 
    window.closeToast = closeToast;
    const params = new URLSearchParams(window.location.search);
    if (params.get('expired') === 'true') {
        const toast = document.getElementById('sessionTimeoutToast');
        if (toast) {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0) scale(1)';
            toast.style.pointerEvents = 'auto';
            toast.style.visibility = 'visible';
            setTimeout(() => {
                closeToast();
            }, 7000);
        }
    }
    // -------------------------------------------------------
    // ELEMENTOS DEL FORMULARIO DE LOGIN
    // -------------------------------------------------------
    const loginForm = document.getElementById("loginForm");
    const contrasenaInput = document.getElementById("contrasena");
    const btnTogglePassword = document.getElementById("btnTogglePassword");
    const eyeIcon = document.getElementById("eyeIcon");
    const alertMessage = document.getElementById("alertMessage");
    const btnSubmit = document.getElementById("btnSubmit");
    const numeroDocumentoInput = document.getElementById("numeroDocumento");
    // Mostrar/ocultar contraseña
    if (btnTogglePassword && contrasenaInput && eyeIcon) {
        btnTogglePassword.addEventListener("click", () => {
            if (contrasenaInput.type === "password") {
                contrasenaInput.type = "text";
                eyeIcon.className = "bi bi-eye-slash";
            }
            else {
                contrasenaInput.type = "password";
                eyeIcon.className = "bi bi-eye";
            }
        });
    }
    // Activación del botón del envío cuando hay datos en los campos
    function toggleButtonState() {
        if (!btnSubmit || !numeroDocumentoInput || !contrasenaInput)
            return;
        const usuario = numeroDocumentoInput.value.trim();
        const contrasena = contrasenaInput.value.trim();
        if (usuario !== "" && contrasena !== "") {
            btnSubmit.classList.add("active");
        }
        else {
            btnSubmit.classList.remove("active");
        }
    }
    if (numeroDocumentoInput && contrasenaInput) {
        numeroDocumentoInput.addEventListener("input", toggleButtonState);
        contrasenaInput.addEventListener("input", toggleButtonState);
        toggleButtonState();
    }
    // Fetch al back para validar
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
            e.preventDefault();
            if (alertMessage) {
                alertMessage.classList.add("d-none");
                alertMessage.textContent = "";
            }
            const checkedRadio = document.querySelector('input[name="tipoDocumento"]:checked');
            const tipoDocumento = checkedRadio ? checkedRadio.value : "DNI";
            const numeroDocumento = numeroDocumentoInput ? numeroDocumentoInput.value : "";
            const contrasena = contrasenaInput ? contrasenaInput.value : "";
            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.textContent = "Verificando...";
            }
            try {
                const formData = new URLSearchParams();
                formData.append("tipoDocumento", tipoDocumento);
                formData.append("numeroDocumento", numeroDocumento);
                formData.append("contrasena", contrasena);
                const response = yield fetch("/Auth/ValidarLogin", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: formData
                });
                const data = yield response.json();
                if (data.success) {
                    window.location.href = data.redirectUrl;
                }
                else {
                    // Si la cuenta está bloqueada, redirigir a la vista de bloqueo
                    if (data.isBlocked) {
                        const matches = data.message.match(/\d+/g);
                        const minutos = matches
                            ? parseInt(matches[matches.length - 1], 10)
                            : 15;
                        window.location.href = `/Auth/CuentaBloqueada?tiempo=${minutos}`;
                        return;
                    }
                    // Mostrar mensaje de error normal
                    if (alertMessage) {
                        alertMessage.textContent = data.message;
                        alertMessage.classList.remove("d-none");
                    }
                    if (btnSubmit) {
                        btnSubmit.disabled = false;
                        btnSubmit.textContent = "Ingresar";
                    }
                }
            }
            catch (error) {
                console.error("Error:", error);
                if (alertMessage) {
                    alertMessage.textContent = "Ocurrió un error inesperado.";
                    alertMessage.classList.remove("d-none");
                }
                if (btnSubmit) {
                    btnSubmit.disabled = false;
                    btnSubmit.textContent = "Ingresar";
                }
            }
        }));
    }
});
