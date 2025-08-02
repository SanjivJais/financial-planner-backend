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

        [BsonElement("planIds")]
        public List<string> PlanIds { get; set; } = new List<string>();

        [BsonElement("activePlanId")]
        public string ActivePlanId { get; set; } = string.Empty;

        [BsonElement("createdAt"), BsonRequired]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [BsonElement("updatedAt"), BsonRequired]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}



