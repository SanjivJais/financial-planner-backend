namespace finsight_ai.Models.DTOs.EngineParameter
{
    public class CreateEngineParameterDTO
    {
        public int NumberOfSimulations { get; set; } = 15000;
        public double AssumedAnnualInflationRate { get; set; }
        public double ConservativeAnnualReturn { get; set; }
        public double ConservativeAnnualVolatility { get; set; }
        public double ModerateAnnualReturn { get; set; }
        public double ModerateAnnualVolatility { get; set; }
        public double AggressiveAnnualReturn { get; set; }
        public double AggressiveAnnualVolatility { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
