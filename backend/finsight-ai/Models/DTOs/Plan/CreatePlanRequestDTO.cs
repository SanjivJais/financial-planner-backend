namespace finsight_ai.Models.DTOs.Plan
{
    public class CreatePlanRequestDTO
    {
        public string UserId { get; set; }
        public string PlanTitle { get; set; } = "Untitled Plan";
        public string PlanDescription { get; set; }
        public int BirthYear { get; set; }
        public List<GoalDTO> Goals { get; set; } = new List<GoalDTO>();
        public ScenarioParameterDTO ScenarioParameters { get; set; } = new ScenarioParameterDTO();
    }

    public class GoalDTO
    {
        public string GoalName { get; set; }
        public decimal TargetAmountCurrentValue { get; set; }
        public int TargetYear { get; set; }
    }
}
