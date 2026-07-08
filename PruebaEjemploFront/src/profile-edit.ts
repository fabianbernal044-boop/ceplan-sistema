// profile-edit.ts

function initProfileInlineEdit(): void {
    const toggleButtons = document.querySelectorAll<HTMLButtonElement>('.edit-toggle-btn');
    console.log('🔍 Botones de edición encontrados:', toggleButtons.length);

    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', function (this: HTMLButtonElement) {
            const fieldName = this.dataset.targetField;
            console.log('✏️ Click en botón, campo:', fieldName);
            if (!fieldName) return;

            const input = document.querySelector<HTMLInputElement>(
                `.editable-field[data-field="${fieldName}"]`
            );
            if (!input) {
                console.error('❌ No se encontró input para', fieldName);
                return;
            }

            const isReadonly = input.hasAttribute('readonly');
            const icon = this.querySelector('i');
            console.log(`📝 Campo ${fieldName} readonly:`, isReadonly);

            if (isReadonly) {
                // Habilitar edición
                console.log('🔓 Habilitando edición');
                input.removeAttribute('readonly');
                input.classList.remove('bg-light');
                input.classList.add('bg-white', 'border');
                if (icon) {
                    icon.className = 'bi bi-check-lg';
                }
                this.title = 'Guardar';
            } else {
                // Guardar cambios
                console.log('💾 Guardando cambios');
                const value = input.value.trim();
                const data: Record<string, string> = { [fieldName]: value };

                if (fieldName === 'TelefonoSecundario') {
                    const tipoSelect = document.querySelector<HTMLSelectElement>(
                        'select[data-field="TipoTelefonoSecundario"]'
                    );
                    if (tipoSelect) {
                        data['TipoTelefonoSecundario'] = tipoSelect.value;
                    }
                }

                fetch('/Home/ActualizarPerfil', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                })
                    .then((response) => response.json())
                    .then((result) => {
                        if (result.success) {
                            console.log('✅ Guardado exitoso');
                            input.setAttribute('readonly', 'readonly');
                            input.classList.add('bg-light');
                            input.classList.remove('bg-white', 'border');
                            if (icon) {
                                icon.className = 'bi bi-pencil';
                            }
                            this.title = 'Editar';
                            alert('Cambios guardados correctamente.');
                        } else {
                            console.error('❌ Error del servidor:', result.message);
                            alert('Error: ' + (result.message || 'No se pudo actualizar.'));
                        }
                    })
                    .catch((error) => {
                        console.error('❌ Error de red:', error);
                        alert('Error de conexión al guardar.');
                    });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀DOM cargado, iniciando editor inline...');
    initProfileInlineEdit();
});