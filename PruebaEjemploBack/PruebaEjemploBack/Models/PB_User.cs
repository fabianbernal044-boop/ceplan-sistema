using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PruebaEjemploBack.Models
{
    [Table("PB_User")]
    public class PB_User
    {
        [Key]
        public int Id { get; set; }

        // Credenciales e Identificación
        [Required]
        [StringLength(3)]
        public string TipoDocumento { get; set; } = "DNI"; 

        [Required]
        [StringLength(20)]
        public string NumeroDocumento { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string Contrasena { get; set; } = string.Empty;

        // Información Básica del Perfil
        [Required]
        [StringLength(100)]
        public string Nombres { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string PrimerApellido { get; set; } = string.Empty;

        [StringLength(100)]
        public string? SegundoApellido { get; set; }

        [Required]
        [DataType(DataType.Date)]
        public DateTime FechaNacimiento { get; set; }

        [StringLength(50)]
        public string Nacionalidad { get; set; } = "Peruana";

        [Required]
        [StringLength(20)]
        public string Sexo { get; set; } = string.Empty;

        // Datos de Contacto
        [Required]
        [StringLength(150)]
        [EmailAddress]
        public string CorreoPrincipal { get; set; } = string.Empty;

        [StringLength(150)]
        [EmailAddress]
        public string? CorreoSecundario { get; set; }

        [Required]
        [StringLength(30)]
        public string TelefonoMovil { get; set; } = string.Empty;

        [StringLength(20)]
        public string? TipoTelefonoSecundario { get; set; }

        [StringLength(30)]
        public string? TelefonoSecundario { get; set; }

        // Información Laboral / Institucional
        [StringLength(100)]
        public string Cargo { get; set; } = "Administrador de Recursos";

        [StringLength(100)]
        public string Institucion { get; set; } = "011 Ministerio de Salud";

        [StringLength(20)]
        public string EstadoUsuario { get; set; } = "Activo";

        [StringLength(20)]
        public string? TipoContratacion { get; set; }

        [DataType(DataType.Date)]
        public DateTime? FechaContratacion { get; set; }

        // Control Lógico de Bloqueo de Sesión
        public int IntentosFallidos { get; set; } = 0;

        public DateTime? FechaBloqueo { get; set; }
    }
}