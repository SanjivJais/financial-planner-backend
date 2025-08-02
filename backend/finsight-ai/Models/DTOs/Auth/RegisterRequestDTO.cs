namespace finsight_ai.Models.DTOs.Auth
{
    public class RegisterRequestDTO
    {
        public string Email { get; set; }
        public string Password { get; set; }
        public int BirthYear { get; set; }
    }
}
