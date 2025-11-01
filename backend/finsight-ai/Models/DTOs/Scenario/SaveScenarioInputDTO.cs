using finsight_ai.Models.Entities;

namespace finsight_ai.Models.DTOs.Scenario
{
    public class SaveScenarioInputDTO
    {
        public string PlanId { get; set; } = string.Empty;
        public string ScenarioTitle { get; set; } = "Untitled Scenario";
        public string ScenarioDescription { get; set; } = string.Empty;
        public ScenarioParameters ScenarioParameters { get; set; } = new ScenarioParameters();
        public ScenarioResult ScenarioResult { get; set; } = new ScenarioResult();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime LastUpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
