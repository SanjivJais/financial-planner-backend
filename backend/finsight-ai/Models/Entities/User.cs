using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace finsight_ai.Models.Entities
{
    public class User
    {
        [BsonId]
        [BsonElement("_id"), BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("email"), BsonRequired]
        public string Email { get; set; } = string.Empty;

        [BsonElement("passwordHash"), BsonRequired]
        public string PasswordHash { get; set; } = string.Empty;

        [BsonElement("name")]
        public string Name { get; set; } = string.Empty;

        [BsonElement("birthYear")]
        public int BirthYear { get; set; } = 0;

        [BsonElement("financialGoals")]
        public List<FinancialGoal> FinancialGoals { get; set; } = new List<FinancialGoal>();

        [BsonElement("activeFinancialScenario")]
        public ActiveFinancialScenario ActiveFinancialScenario { get; set; } = new ActiveFinancialScenario();

        [BsonElement("simulationResults")]
        public List<SimulationResultRef> SimulationResults { get; set; } = new List<SimulationResultRef>();

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }



    public class ActiveFinancialScenario
    {
        [BsonElement("plannedRetirementAge")]
        public int PlannedRetirementAge { get; set; } = 60;

        [BsonElement("currentSaving")]
        public decimal CurrentSaving { get; set; } = 0;

        [BsonElement("monthlyNewContribution")]
        public decimal MonthlyNewContribution { get; set; } = 0;

        [BsonElement("expectedYearlyContributionIncrement")]
        public decimal ExpectedYearlyContributionIncrement { get; set; } = 0; // in percentage

        [BsonElement("riskToleranceProfile")]
        public string RiskToleranceProfile { get; set; } = "Moderate"; // e.g., Conservative, Moderate, Aggressive
    }


    public class SimulationResultRef
    {
        [BsonElement("resultId")]
        public string ResultId { get; set; } = string.Empty;

        [BsonElement("isActive")]
        public bool IsActive { get; set; } = true;
    }
}



