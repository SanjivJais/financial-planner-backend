namespace finsight_ai.Models.DTOs.Auth
{
    public class LoginResponseDTO
    {
        public string Id { get; set; }

        public string Email { get; set; }

        public string Token { get; set; }

        public string Name { get; set; }

        public int BirthYear { get; set; }

        public List<string> PlanIds { get; set; }

        public string ActivePlanId { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }
    }
}
