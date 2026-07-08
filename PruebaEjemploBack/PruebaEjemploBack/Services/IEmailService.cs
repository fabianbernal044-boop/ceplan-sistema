using System.Threading.Tasks;

namespace PruebaEjemploBack.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(string toEmail, string subject, string body);
    }
}