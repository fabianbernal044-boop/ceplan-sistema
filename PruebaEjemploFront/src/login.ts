// login.ts
document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------
    // MOSTRAR TOAST DE SESIÓN EXPIRADA
    // -------------------------------------------------------
    
    // Definir función closeToast antes de usarla
    const closeToast = () => {
        const toast = document.getElementById('sessionTimeoutToast');
        if (!toast) return;
        // Ocultar con transición
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px) scale(0.95)';
        toast.style.pointerEvents = 'none';
    
        setTimeout(() => {
            toast.style.visibility = 'hidden';
        }, 350);
    };

    // Exponer closeToast globalmente 
    (window as any).closeToast = closeToast;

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
    const loginForm = document.getElementById("loginForm") as HTMLFormElement | null;
    const contrasenaInput = document.getElementById("contrasena") as HTMLInputElement | null;
    const btnTogglePassword = document.getElementById("btnTogglePassword") as HTMLButtonElement | null;
    const eyeIcon = document.getElementById("eyeIcon") as HTMLElement | null;
    const alertMessage = document.getElementById("alertMessage") as HTMLDivElement | null;
    const btnSubmit = document.getElementById("btnSubmit") as HTMLButtonElement | null;
    const numeroDocumentoInput = document.getElementById("numeroDocumento") as HTMLInputElement | null;

    // Mostrar/ocultar contraseña
    if (btnTogglePassword && contrasenaInput && eyeIcon) {
        btnTogglePassword.addEventListener("click", () => {
            if (contrasenaInput.type === "password") {
                contrasenaInput.type = "text";
                eyeIcon.className = "bi bi-eye-slash";
            } else {
                contrasenaInput.type = "password";
                eyeIcon.className = "bi bi-eye";
            }
        });
    }

    // Activación del botón del envío cuando hay datos en los campos
    function toggleButtonState(): void {
        if (!btnSubmit || !numeroDocumentoInput || !contrasenaInput) return;
        const usuario = numeroDocumentoInput.value.trim();
        const contrasena = contrasenaInput.value.trim();
        if (usuario !== "" && contrasena !== "") {
            btnSubmit.classList.add("active");
        } else {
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
        loginForm.addEventListener("submit", async (e: Event) => {
            e.preventDefault();

            if (alertMessage) {
                alertMessage.classList.add("d-none");
                alertMessage.textContent = "";
            }

            const checkedRadio = document.querySelector('input[name="tipoDocumento"]:checked') as HTMLInputElement | null;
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

                const response = await fetch("/Auth/ValidarLogin", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: formData
                });

                const data = await response.json();

                if (data.success) {
                  window.location.href = data.redirectUrl;
                } else {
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

            } catch (error) {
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
        });
    }
});