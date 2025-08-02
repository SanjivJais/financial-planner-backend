namespace finsight_ai.Models.DTOs.Plan
{
    public class ScenarioParameterDTO
    {
        public decimal CurrentSavings { get; set; }
        public decimal MonthlyNewInvestment { get; set; }
        public decimal YearlyIncreaseInInvestment { get; set; } // in percentage
        public RiskProfileDTO RiskProfile { get; set; } = new RiskProfileDTO();
    }

    public class RiskProfileDTO
    {
        public double ConservativePercent { get; set; }
        public double ModeratePercent { get; set; }
        public double AggressivePercent { get; set; }
    }
}
