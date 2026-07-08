// layout.ts
document.addEventListener("DOMContentLoaded", (): void => {
    initSidebarFixed();
    initLogoutHandler();
});

/* -------------------- SIDEBAR -------------------- */
function initSidebarFixed(): void {
    const sidebar = document.getElementById("sidebarOverlay") as HTMLDivElement | null;
    const toggleBtn = document.getElementById("sidebarToggleBtn") as HTMLButtonElement | null;
    const inlineToggleBtn = document.getElementById("inlineToggleBtn") as HTMLElement | null;

    if (!sidebar || !toggleBtn) return;

    const toggleSidebar = (): void => {
        sidebar.classList.toggle("hidden");
    };

    toggleBtn.addEventListener("click", toggleSidebar);
    if (inlineToggleBtn) {
        inlineToggleBtn.addEventListener("click", toggleSidebar);
    }
}

/* -------------------- LOGOUT -------------------- */
async function ejecutarCierreSesion(): Promise<void> {
    try {
        const response = await fetch("/Auth/Logout", { method: "POST" });
        const data = await response.json();
        if (data.success) {
            window.location.href = data.redirectUrl;
        }
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
        window.location.href = "/Auth/Login";
    }
}

function initLogoutHandler(): void {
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