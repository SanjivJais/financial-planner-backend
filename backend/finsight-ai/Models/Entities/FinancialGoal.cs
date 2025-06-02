using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace finsight_ai.Models.Entities
{
    public class FinancialGoal
    {
        [BsonId]
        [BsonElement("_id"), BsonRepresentation(MongoDB.Bson.BsonType.ObjectId)]
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("goalName")]
        public string GoalName { get; set; } = string.Empty;

        [BsonElement("targetAmountCurrentValue"), BsonRequired]
        public decimal TargetAmountCurrentValue { get; set; } = 0;

        [BsonElement("targetYear"), BsonRequired]
        public int TargetYear { get; set; } = 0;

        [BsonElement("priority")]
        public int Priority { get; set; } = 1;

        [BsonElement("notes")]
        public string Notes { get; set; } = string.Empty;

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
