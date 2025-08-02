namespace finsight_ai.Models.DTOs.Plan
{
    public class SimulationInputDTO
    {
        public List<GoalDTO> Goals { get; set; } = new List<GoalDTO>();
        public ScenarioParameterExtendedDTO ScenarioParameters { get; set; } = new ScenarioParameterExtendedDTO();
        public EngineParametersDTO EngineParameters { get; set; } = new EngineParametersDTO();
    }

    public class ScenarioParameterExtendedDTO: ScenarioParameterDTO
    {
        public int BirthYear { get; set; }
    }

    public class EngineParametersDTO
    {
        public int NumberOfSimulations { get; set; } = 15000;
        public double AssumedAnnualInflationRate { get; set; }
        public double ConservativeAnnualReturn { get; set; }
        public double ConservativeAnnualVolatility { get; set; }
        public double ModerateAnnualReturn { get; set; }
        public double ModerateAnnualVolatility { get; set; }
        public double AggressiveAnnualReturn { get; set; }
        public double AggressiveAnnualVolatility { get; set; }
    }
}
