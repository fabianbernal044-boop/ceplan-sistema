using Microsoft.AspNetCore.Mvc;
using PruebaEjemploBack.Data;
using PruebaEjemploBack.Models;
using PruebaEjemploBack.Services;   
using System;
using System.Linq;
using System.Threading.Tasks;       

namespace PruebaEjemploBack.Controllers
{
    public class AuthController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IEmailService _emailService;  // <-- nuevo campo

        public AuthController(ApplicationDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // VISTA DEL LOGIN (GET)
        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        // login proceso POST
        [HttpPost]
        public IActionResult ValidarLogin(string tipoDocumento, string numeroDocumento, string contrasena)
        {
            var usuario = _context.PB_Users
                .FirstOrDefault(u => u.TipoDocumento == tipoDocumento && u.NumeroDocumento == numeroDocumento);

            if (usuario == null)
            {
                return Json(new { success = false, message = "El usuario o documento ingresado no existe." });
            }

            // --- CONTROL DE BLOQUEO ---
            if (usuario.FechaBloqueo.HasValue)
            {
                if (DateTime.Now >= usuario.FechaBloqueo.Value.AddMinutes(15))
                {
                    usuario.IntentosFallidos = 0;
                    usuario.FechaBloqueo = null;
                    _context.SaveChanges();
                }
                else
                {
                    var tiempoRestante = usuario.FechaBloqueo.Value.AddMinutes(15) - DateTime.Now;
                    return Json(new { 
                        success = false, 
                        isBlocked = true,
                        message = $"Tu cuenta está bloqueada temporalmente por exceso de intentos fallidos. Intenta de nuevo en {Math.Ceiling(tiempoRestante.TotalMinutes)} minuto(s)." 
                    });
                }
            }

            if (usuario.EstadoUsuario == "Inactivo")
            {
                return Json(new { success = false, message = "El usuario se encuentra inactivo. Contacte con soporte." });
            }

            // --- VALIDACIÓN DE CONTRASEÑA ---
            bool contrasenaValida = BCrypt.Net.BCrypt.Verify(contrasena, usuario.Contrasena);

            if (contrasenaValida)
            {
                usuario.IntentosFallidos = 0;
                usuario.FechaBloqueo = null;
                _context.SaveChanges();

                HttpContext.Session.SetString("UsuarioId", usuario.Id.ToString());
                HttpContext.Session.SetString("NombreCompleto", $"{usuario.Nombres} {usuario.PrimerApellido}");

                return Json(new { success = true, redirectUrl = Url.Action("Index", "Home") });
            }
            else
            {
                usuario.IntentosFallidos++;

                if (usuario.IntentosFallidos >= 3)
                {
                    usuario.FechaBloqueo = DateTime.Now;
                    _context.SaveChanges();

                    // 🔔 Enviar correo de bloqueo en segundo plano
                    _ = Task.Run(async () =>
                    {
                        try
                        {
                            string subject = "Cuenta bloqueada temporalmente";
                            string body = $@"
                                <h3>Cuenta bloqueada</h3>
                                <p>Hola {usuario.Nombres},</p>
                                <p>Tu cuenta ha sido bloqueada por 15 minutos debido a múltiples intentos fallidos de inicio de sesión.</p>
                                <p>Si no fuiste tú, te recomendamos cambiar tu contraseña.</p>
                                <p>Saludos,<br>Sistema CEPLAN</p>";
                            await _emailService.SendEmailAsync(usuario.CorreoPrincipal, subject, body);
                        }
                        catch (Exception ex)
                        {
                            Console.WriteLine($"Error enviando correo de bloqueo: {ex.Message}");
                        }
                    });

                    return Json(new { 
                        success = false, 
                        isBlocked = true,
                        message = "Has superado los 3 intentos permitidos. Tu cuenta ha sido bloqueada por 15 minutos." 
                    });
                }
                else
                {
                    _context.SaveChanges();
                    int intentosRestantes = 3 - usuario.IntentosFallidos;
                    return Json(new { 
                        success = false, 
                        message = $"Contraseña incorrecta. Te quedan {intentosRestantes} intento(s) antes de bloquear la cuenta." 
                    });
                }
            }
        }

        // CUENTA BLOQUEADA (GET)
        [HttpGet]
        public IActionResult CuentaBloqueada(int tiempo = 15)
        {
            ViewBag.TiempoBloqueo = tiempo;
            return View();
        }

        // 4. Cerrar Sesión (POST)
        [HttpPost]
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return Json(new { success = true, redirectUrl = Url.Action("Login", "Auth") });
        }
    }
}