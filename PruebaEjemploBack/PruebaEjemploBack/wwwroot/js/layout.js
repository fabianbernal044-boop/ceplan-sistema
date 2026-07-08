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
// layout.ts
document.addEventListener("DOMContentLoaded", () => {
    initSidebarFixed();
    initLogoutHandler();
});
/* -------------------- SIDEBAR -------------------- */
function initSidebarFixed() {
    const sidebar = document.getElementById("sidebarOverlay");
    const toggleBtn = document.getElementById("sidebarToggleBtn");
    const inlineToggleBtn = document.getElementById("inlineToggleBtn");
    if (!sidebar || !toggleBtn)
        return;
    const toggleSidebar = () => {
        sidebar.classList.toggle("hidden");
    };
    toggleBtn.addEventListener("click", toggleSidebar);
    if (inlineToggleBtn) {
        inlineToggleBtn.addEventListener("click", toggleSidebar);
    }
}
/* -------------------- LOGOUT -------------------- */
function ejecutarCierreSesion() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("/Auth/Logout", { method: "POST" });
            const data = yield response.json();
            if (data.success) {
                window.location.href = data.redirectUrl;
            }
        }
        catch (error) {
            console.error("Error al cerrar sesión:", error);
            window.location.href = "/Auth/Login";
        }
    });
}
function initLogoutHandler() {
    // Botón en el modal de confirmación
    const btnLogoutConfirm = document.getElementById("btnLogoutConfirm");
    if (btnLogoutConfirm) {
        btnLogoutConfirm.addEventListener("click", () => {
            ejecutarCierreSesion();
        });
    }
    // Botón en la sidebar 
    const btnManualLogout = document.getElementById("btnManualLogout");
    if (btnManualLogout) {
        btnManualLogout.addEventListener("click", (e) => {
            e.preventDefault();
            ejecutarCierreSesion();
        });
    }
}
