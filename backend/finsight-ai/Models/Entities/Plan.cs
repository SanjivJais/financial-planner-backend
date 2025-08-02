using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;

namespace finsight_ai.Models.Entities
{
    public class Plan
    {
        [BsonId]
        [BsonElement("_id"), BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("userId"), BsonRequired]
        public string UserId { get; set; } = string.Empty;

        [BsonElement("planTitle")]
        public string PlanTitle { get; set; } = "Untitled Plan";

        [BsonElement("planDescription")]
        public string PlanDescription { get; set; } = string.Empty;

        [BsonElement("goals")]
        public List<Goal> Goals { get; set; } = new List<Goal>();

        [BsonElement("scenarios")]
        public List<Scenario> Scenarios { get; set; } = new List<Scenario>();

        [BsonElement("activeScenario")]
        public Scenario ActiveScenario { get; set; } = new Scenario();

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }


    public class Goal
    {
        [BsonElement("goalName"), BsonRequired]
        public string GoalName { get; set; } = string.Empty;

        [BsonElement("targetAmountCurrentValue"), BsonRequired]
        public decimal TargetAmountCurrentValue { get; set; } = 0;

        [BsonElement("targetYear"), BsonRequired]
        public int TargetYear { get; set; } = 0;
    }


    public class Scenario
    {
        [BsonId]
        [BsonElement("_id"), BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("scenarioTitle")]
        public string ScenarioTitle { get; set; } = "Untitled Scenario";

        [BsonElement("scenarioDescription")]
        public string ScenarioDescription { get; set; } = string.Empty;

        [BsonElement("scenarioParameters")]
        public ScenarioParameters ScenarioParameters { get; set; } = new ScenarioParameters();

        [BsonElement("scenarioResult")]
        public ScenarioResult ScenarioResult { get; set; } = new ScenarioResult();

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime LastUpdatedAt { get; set; } = DateTime.UtcNow;
    }


    public class ScenarioParameters
    {
        [BsonElement("currentSavings")]
        public decimal CurrentSavings { get; set; } = 0;

        [BsonElement("monthlyNewInvestment")]
        public decimal MonthlyNewInvestment { get; set; } = 0;

        [BsonElement("yearlyIncreaseInInvestment")]
        public decimal YearlyIncreaseInInvestment { get; set; } = 0; // in percentage

        [BsonElement("RiskProfile")]
        public RiskProfile RiskProfile { get; set; } = new RiskProfile();

        [BsonElement("engineParameter")]
        public EngineParameter EngineParameter { get; set; } = new EngineParameter();
    }

    public class RiskProfile
    {
        [BsonElement("conservativePercent")]
        public double ConservativePercent { get; set; }

        [BsonElement("moderatePercent")]
        public double ModeratePercent { get; set; }

        [BsonElement("aggressivePercent")]
        public double AggressivePercent { get; set; }
    }

    public class ScenarioResult
    {
        [BsonElement("goalsSuccess")]
        public List<GoalSuccess> GoalsSuccess { get; set; } = new List<GoalSuccess>();

        [BsonElement("percentilePath")]
        public PercentilePath PercentilePath { get; set; } = new PercentilePath();

    }

    public class GoalSuccess
    {
        [BsonElement("goalName"), BsonRequired]
        public string GoalName { get; set; } = string.Empty;

        [BsonElement("inflatedTargetAmount"), BsonRequired]
        public decimal InflatedTargetAmount { get; set; } = 0;

        [BsonElement("targetYear"), BsonRequired]
        public int TargetYear { get; set; } = 0;

        [BsonElement("probabilityOfSuccess"), BsonRequired]
        public double ProbabilityOfSuccess { get; set; } = 0.0;
    }


    public class PercentilePath
    {
        [BsonElement("fifthPercentile")]
        public List<YearValuePair> FifthPercentile { get; set; } = new List<YearValuePair>();

        [BsonElement("median")]
        public List<YearValuePair> Median { get; set; } = new List<YearValuePair>();

        [BsonElement("ninetyFifthPercentile")]
        public List<YearValuePair> NinetyFifthPercentile { get; set; } = new List<YearValuePair>();
    }

    public class YearValuePair
    {
        [BsonElement("year")]
        public int Year { get; set; } = 0;

        [BsonElement("value")]
        public decimal Value { get; set; } = 0;
    }
}
