using Microsoft.EntityFrameworkCore;
using PruebaEjemploBack.Models;

namespace PruebaEjemploBack.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<PB_User> PB_Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
        
            modelBuilder.Entity<PB_User>().ToTable("PB_User");
        }
    }
}