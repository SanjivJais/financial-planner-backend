using finsight_ai.Models.Entities;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;

namespace finsight_ai.Models.DTOs.Auth
{
    public class LoginResponseDTO
    {
        public string Id { get; set; }

        public string Email { get; set; }

        public string Token { get; set; }

        public string Name { get; set; }

        public int BirthYear { get; set; }

        public List<FinancialGoal> FinancialGoals { get; set; }

        public ActiveFinancialScenario ActiveFinancialScenario { get; set; }

        public List<SimulationResultRef> SimulationResults { get; set; } 

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }
    }
}
