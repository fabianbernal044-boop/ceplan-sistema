"use strict";
// dashboard.ts
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
document.addEventListener("DOMContentLoaded", () => {
    const btnManualLogout = document.getElementById("btnManualLogout");
    const btnStayConnected = document.getElementById("btnStayConnected");
    const countdownText = document.getElementById("countdownText");
    const modalElement = document.getElementById("inactivityModal");
    let inactivityModal = null;
    if (modalElement && window.bootstrap) {
        inactivityModal = new window.bootstrap.Modal(modalElement);
    }
    // tiempos para la inactividad y la cuenta regresiva (10s para la inactivdad + 10s de cuenta regresiva)
    const TIEMPO_INACTIVIDAD = 10 * 1000;
    const TIEMPO_CUENTA_REGRESIVA = 10; // Esto se puede editar según la necesidad
    let timerInactividad;
    let timerConteoRegresivo;
    let segundosRestantes = TIEMPO_CUENTA_REGRESIVA;
    // cerrar sesión y redirigir con parámetro expired=true
    const ejecutarCierreSesion = () => __awaiter(void 0, void 0, void 0, function* () {
        try {
            // llamamos al backend para limpiar la sesión 
            yield fetch("/Auth/Logout", { method: "POST" });
        }
        catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
        finally {
            // siempre redirigir al login con el parámetro de expiración
            window.location.href = "/Auth/Login?expired=true";
        }
    });
    // cuenta regresiva 
    const iniciarConteoRegresivo = () => {
        segundosRestantes = TIEMPO_CUENTA_REGRESIVA;
        if (countdownText)
            countdownText.textContent = segundosRestantes.toString();
        timerConteoRegresivo = window.setInterval(() => {
            segundosRestantes--;
            if (countdownText)
                countdownText.textContent = segundosRestantes.toString();
            if (segundosRestantes <= 0) {
                clearInterval(timerConteoRegresivo);
                if (inactivityModal)
                    inactivityModal.hide();
                ejecutarCierreSesion();
            }
        }, 1000);
    };
    // reiniciar temporizadores
    const resetearTemporizadores = () => {
        // no hacer nada si el modal ya está visible
        if (modalElement === null || modalElement === void 0 ? void 0 : modalElement.classList.contains('show'))
            return;
        clearTimeout(timerInactividad);
        clearInterval(timerConteoRegresivo);
        timerInactividad = window.setTimeout(() => {
            if (inactivityModal) {
                inactivityModal.show();
                iniciarConteoRegresivo();
            }
        }, TIEMPO_INACTIVIDAD);
    };
    // eventos de actividad para evitar la sesión expirada
    const registrarEventosActividad = () => {
        const eventos = ["mousemove", "keypress", "click", "scroll", "touchstart"];
        eventos.forEach(evento => {
            document.addEventListener(evento, resetearTemporizadores);
        });
    };
    // botones
    if (btnStayConnected) {
        btnStayConnected.addEventListener("click", () => {
            if (inactivityModal)
                inactivityModal.hide();
            resetearTemporizadores(); // al cerrar el modal, reinicia el temporizador
        });
    }
    if (btnManualLogout) {
        btnManualLogout.addEventListener("click", (e) => {
            e.preventDefault();
            ejecutarCierreSesion();
        });
    }
    // iniciar ciclo de reseteo
    resetearTemporizadores();
    registrarEventosActividad();
});
