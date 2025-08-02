using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace finsight_ai.Models.Entities
{
    public class EngineParameter
    {
        [BsonId]
        [BsonElement("_id"), BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("numberOfSimulations"), BsonRequired]
        public int NumberOfSimulations { get; set; } = 15000;

        [BsonElement("assumedAnnualInflationRate"), BsonRequired]
        public double AssumedAnnualInflationRate { get; set; }

        // Risk profile parameters
        [BsonElement("conservativeAnnualReturn"), BsonRequired]
        public double ConservativeAnnualReturn { get; set; }

        [BsonElement("conservativeAnnualVolatility"), BsonRequired]
        public double ConservativeAnnualVolatility { get; set; }

        [BsonElement("moderateAnnualReturn"), BsonRequired]
        public double ModerateAnnualReturn { get; set; }

        [BsonElement("moderateAnnualVolatility"), BsonRequired]
        public double ModerateAnnualVolatility { get; set; }

        [BsonElement("aggressiveAnnualReturn"), BsonRequired]
        public double AggressiveAnnualReturn { get; set; }

        [BsonElement("aggressiveAnnualVolatility"), BsonRequired]
        public double AggressiveAnnualVolatility { get; set; }

        [BsonElement("isActive"), BsonRequired]
        public bool IsActive { get; set; } = true;

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
