using finsight_ai.Data;
using finsight_ai.Models.DTOs.Scenario;
using finsight_ai.Models.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace finsight_ai.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ScenarioController : ControllerBase
    {
        private readonly IMongoCollection<Plan> _plansCollection;
        public ScenarioController(MongoDbService dbService)
        {
            _plansCollection = dbService.Database?.GetCollection<Plan>("plans")
                ?? throw new ArgumentNullException(nameof(dbService), "Database collection 'plans' not found.");
        }

        //Save scenario
        [HttpPost("save")]
        [Authorize]
        public async Task<IActionResult> SaveScenario([FromBody] SaveScenarioInputDTO newScenario)
        {
            if (newScenario == null)
            {
                return BadRequest("Scenario data is null.");
            }
            if(string.IsNullOrEmpty(newScenario.PlanId))
            {
                return BadRequest("PlanId is required to save a scenario.");
            }
            try
            {
                var scenario = new Scenario
                {
                    ScenarioTitle = newScenario.ScenarioTitle,
                    ScenarioDescription = newScenario.ScenarioDescription,
                    ScenarioParameters = newScenario.ScenarioParameters,
                    ScenarioResult = newScenario.ScenarioResult,
                    CreatedAt = newScenario.CreatedAt,
                    LastUpdatedAt = newScenario.LastUpdatedAt
                };

                var filter = Builders<Plan>.Filter.Eq(p => p.Id, newScenario.PlanId);
                var update = Builders<Plan>.Update.Push(p => p.Scenarios, scenario);
                var result = await _plansCollection.UpdateOneAsync(filter, update);
                if (result.MatchedCount == 0)
                {
                    return NotFound($"Plan with ID {newScenario.PlanId} not found.");
                }
                return Ok(new { message = "Scenario saved successfully.", scenarioId = scenario.Id });
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, $"Error saving scenario: {ex.Message}");
            }
        }

    }
}
