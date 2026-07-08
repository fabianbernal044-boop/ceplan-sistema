using Microsoft.AspNetCore.Mvc;
using PruebaEjemploBack.Data;
using PruebaEjemploBack.Models;
using PruebaEjemploBack.Models.Dtos;
using System.Linq;
using System.Threading.Tasks;

namespace PruebaEjemploBack.Controllers
{
    public class HomeController : Controller
    {
        private readonly ApplicationDbContext _context;

        public HomeController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: /Home/Index
        public IActionResult Index()
        {
            var usuarioId = HttpContext.Session.GetString("UsuarioId");

            
            if (string.IsNullOrEmpty(usuarioId))
            {
                ViewBag.NombreApp = "Sistema CEPLAN";
                return View("Bienvenida");
            }

            if (!int.TryParse(usuarioId, out int id))
            {
                HttpContext.Session.Clear();
                ViewBag.NombreApp = "Sistema CEPLAN";
                return View("Bienvenida");
            }

            var usuario = _context.PB_Users.FirstOrDefault(u => u.Id == id);
            if (usuario == null)
            {
                HttpContext.Session.Clear();
                ViewBag.NombreApp = "Sistema CEPLAN";
                return View("Bienvenida");
            }

            // Usuario autenticado → perfil
            ViewBag.NombreCompleto = $"{usuario.PrimerApellido} {usuario.Nombres}";
            ViewBag.Rol = usuario.Cargo ?? "Usuario";

            return View(usuario);  // Muestra Index.cshtml (perfil)
        }

        // POST: /Home/ActualizarPerfil
        [HttpPost]
        public async Task<IActionResult> ActualizarPerfil([FromBody] ActualizarPerfilDto dto)
        {
            if (dto == null)
                return Json(new { success = false, message = "Datos inválidos." });

            var usuarioId = HttpContext.Session.GetString("UsuarioId");
            if (string.IsNullOrEmpty(usuarioId) || !int.TryParse(usuarioId, out int id))
                return Json(new { success = false, message = "Sesión no válida." });

            var usuario = await _context.PB_Users.FindAsync(id);
            if (usuario == null)
                return Json(new { success = false, message = "Usuario no encontrado." });

            // Actualizar solo los campos recibidos
            if (!string.IsNullOrWhiteSpace(dto.CorreoPrincipal))
                usuario.CorreoPrincipal = dto.CorreoPrincipal;

            if (!string.IsNullOrWhiteSpace(dto.TelefonoMovil))
                usuario.TelefonoMovil = dto.TelefonoMovil;

            if (!string.IsNullOrWhiteSpace(dto.TelefonoSecundario))
                usuario.TelefonoSecundario = dto.TelefonoSecundario;

            if (!string.IsNullOrWhiteSpace(dto.TipoTelefonoSecundario))
                usuario.TipoTelefonoSecundario = dto.TipoTelefonoSecundario;

            _context.PB_Users.Update(usuario);
            await _context.SaveChangesAsync();

            return Json(new { success = true });
        }
    }
}