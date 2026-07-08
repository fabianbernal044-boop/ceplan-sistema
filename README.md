# Sistema de Autenticación y Perfil – CEPLAN

Aplicación web institucional desarrollada con **ASP.NET Core MVC**, **Entity Framework Core** y **SQL Server**.  
Incluye login seguro con bloqueo temporal tras intentos fallidos, pantalla de bienvenida, perfil de usuario con edición inline, barra lateral colapsable, control de inactividad, y envío de correos de notificación (usando Mailtrap en desarrollo).

## Características

- Autenticación con DNI/CE y contraseña (hash BCrypt).
- Bloqueo de cuenta por 15 minutos tras 3 intentos fallidos, con correo de aviso.
- Vista de cuenta bloqueada con tiempo restante.
- Pantalla de bienvenida institucional (fondo SVG, tarjeta central).
- Perfil de usuario con edición inline de campos (fetch API).
- Sidebar de iconos colapsable.
- Modal de inactividad con cuenta regresiva y cierre automático de sesión.
- Toast de sesión expirada al regresar al login.
- Servicio de correo electrónico genérico (configurable para producción).

## Tecnologías

- Backend: ASP.NET Core 8, Entity Framework Core, SQL Server, BCrypt.Net, System.Net.Mail
- Frontend: Bootstrap 5, Bootstrap Icons, TypeScript (compilado a JS), HTML5, CSS3
- Pruebas de correo: Mailtrap SMTP Sandbox

## Instalación y ejecución

1. Clonar el repositorio.
2. Configurar la cadena de conexión en `appsettings.json`.
3. Ejecutar las migraciones (si aplica) o asegurar que la base de datos exista.
4. Configurar credenciales de correo en `appsettings.Development.json` (ver ejemplo debajo).
5. Compilar y ejecutar (`dotnet run` o desde Visual Studio).

## Autor

[Fabian Alejandro Bernal] – Desarrollo full-stack.
Si leyó esto, muchas gracias por su tiempo, espero les guste el resultado de la prueba, sin más, agradecimientos totales por elegirme para la prueba.
