using finsight_ai.Data;
using finsight_ai.Models.DTOs.EngineParameter;
using finsight_ai.Models.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace finsight_ai.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EngineParameterController : ControllerBase
    {
        private readonly IMongoCollection<EngineParameter> _engineParameters;
        public EngineParameterController(MongoDbService dbService) { 
            _engineParameters = dbService.Database?.GetCollection<EngineParameter>("engine_parameters")
                ?? throw new InvalidOperationException("Database collection 'engine_parameters' not found.");
        }

        [HttpPost("create")]
        [Authorize]
        public async Task<IActionResult> CreateEngineParameter([FromBody] CreateEngineParameterDTO createEngineParameterRequest)
        {
            try
            {
                if (createEngineParameterRequest == null)
                {
                    return BadRequest(new { message = "Invalid request data." });
                }
                var newEngineParameter = new EngineParameter
                {
                    NumberOfSimulations = createEngineParameterRequest.NumberOfSimulations,
                    AssumedAnnualInflationRate = createEngineParameterRequest.AssumedAnnualInflationRate,
                    ConservativeAnnualReturn = createEngineParameterRequest.ConservativeAnnualReturn,
                    ConservativeAnnualVolatility = createEngineParameterRequest.ConservativeAnnualVolatility,
                    ModerateAnnualReturn = createEngineParameterRequest.ModerateAnnualReturn,
                    ModerateAnnualVolatility = createEngineParameterRequest.ModerateAnnualVolatility,
                    AggressiveAnnualReturn = createEngineParameterRequest.AggressiveAnnualReturn,
                    AggressiveAnnualVolatility = createEngineParameterRequest.AggressiveAnnualVolatility,
                    IsActive = createEngineParameterRequest.IsActive
                };
                await _engineParameters.InsertOneAsync(newEngineParameter);
                return Ok(new { message = "Engine parameter created successfully." });
            }
            catch(Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new { message = "An error occurred while creating the engine parameter.", error = ex.Message });
            }
        }
    }
}
