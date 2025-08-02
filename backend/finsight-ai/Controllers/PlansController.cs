using finsight_ai.Data;
using finsight_ai.Models.DTOs.Plan;
using finsight_ai.Models.Entities;
using finsight_ai.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace finsight_ai.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PlansController : ControllerBase
    {
        private readonly IMongoCollection<Plan> _plansCollection;
        private readonly IMongoCollection<EngineParameter> _engineParametersCollection;
        private readonly IMongoCollection<User> _usersCollection;
        private readonly ILambdaSimulationService _simulationService;
        public PlansController(MongoDbService dbService, ILambdaSimulationService simulationService) 
        { 
            _plansCollection = dbService.Database?.GetCollection<Plan>("plans")
                ?? throw new ArgumentNullException(nameof(dbService), "Database collection 'plans' not found.");
            _engineParametersCollection = dbService.Database?.GetCollection<EngineParameter>("engine_parameters")
                ?? throw new ArgumentNullException(nameof(dbService), "Database collection 'plans' not found.");
            _usersCollection = dbService.Database?.GetCollection<User>("users");
            _simulationService = simulationService;
        }

        [HttpPost("create")]
        [Authorize]
        public async Task<IActionResult> CreatePlan([FromBody] CreatePlanRequestDTO planRequest)
        {
            try
            {
                if(planRequest == null || string.IsNullOrEmpty(planRequest.UserId) || planRequest.Goals.Count<1)
                {
                    return BadRequest(new { message = "Invalid data!" });
                }

                // execute simulation engine through AWS Lambda and get necessary output values to create the plan
                // get active engine parameters, sorted in descending order of their updatedAt value, the select the first
                var activeEngineParameter = await _engineParametersCollection
                    .Find(ep => ep.IsActive)
                    .SortByDescending(ep => ep.UpdatedAt)
                    .FirstOrDefaultAsync();

                if (activeEngineParameter==null)
                {
                    return BadRequest(new { message = "No active engine parameters found. Please configure the simulation engine parameters." });
                }

                var simulationInput = new SimulationInputDTO
                {
                    Goals = planRequest.Goals.Select(g => new GoalDTO
                    {
                        GoalName = g.GoalName,
                        TargetAmountCurrentValue = g.TargetAmountCurrentValue,
                        TargetYear = g.TargetYear
                    }).ToList(),
                    ScenarioParameters = new ScenarioParameterExtendedDTO 
                    { 
                        BirthYear = planRequest.BirthYear,
                        CurrentSavings = planRequest.ScenarioParameters.CurrentSavings,
                        MonthlyNewInvestment = planRequest.ScenarioParameters.MonthlyNewInvestment,
                        RiskProfile = planRequest.ScenarioParameters.RiskProfile,
                        YearlyIncreaseInInvestment = planRequest.ScenarioParameters.YearlyIncreaseInInvestment
                    },
                    EngineParameters = new EngineParametersDTO
                    {
                        NumberOfSimulations = activeEngineParameter?.NumberOfSimulations ?? 15000,
                        AssumedAnnualInflationRate = activeEngineParameter?.AssumedAnnualInflationRate?? 0.06,
                        ConservativeAnnualReturn = activeEngineParameter?.ConservativeAnnualReturn ?? 0.08,
                        ConservativeAnnualVolatility = activeEngineParameter?.ConservativeAnnualVolatility ?? 0.06,
                        ModerateAnnualReturn = activeEngineParameter?.ModerateAnnualReturn ?? 0.12,
                        ModerateAnnualVolatility = activeEngineParameter?.ModerateAnnualVolatility ?? 0.15,
                        AggressiveAnnualReturn = activeEngineParameter?.AggressiveAnnualReturn ?? 0.16,
                        AggressiveAnnualVolatility = activeEngineParameter?.AggressiveAnnualVolatility ?? 0.22
                    }
                };

                // Call the simulation service to execute the simulation
                var simulationResult = await _simulationService.RunSimulationAsync(simulationInput);

                if(simulationResult == null)
                {
                    return BadRequest(new { message = "Simulation failed. Please check the input data." });
                }

                var newPlan = new Plan
                {
                    UserId = planRequest.UserId,
                    PlanTitle = planRequest.PlanTitle,
                    PlanDescription = planRequest.PlanDescription,
                    Goals = planRequest.Goals.Select(g => new Goal
                    {
                        GoalName = g.GoalName,
                        TargetAmountCurrentValue = g.TargetAmountCurrentValue,
                        TargetYear = g.TargetYear
                    }).ToList(),

                    Scenarios = new List<Scenario>
                    {
                        new Scenario
                        {
                            ScenarioParameters = new ScenarioParameters
                            {
                                CurrentSavings = planRequest.ScenarioParameters.CurrentSavings,
                                MonthlyNewInvestment = planRequest.ScenarioParameters.MonthlyNewInvestment,
                                RiskProfile = new RiskProfile
                                {
                                    ConservativePercent = planRequest.ScenarioParameters.RiskProfile.ConservativePercent,
                                    ModeratePercent = planRequest.ScenarioParameters.RiskProfile.ModeratePercent,
                                    AggressivePercent = planRequest.ScenarioParameters.RiskProfile.AggressivePercent
                                },
                                YearlyIncreaseInInvestment = planRequest.ScenarioParameters.YearlyIncreaseInInvestment,
                                EngineParameter = activeEngineParameter // Assign the active engine parameters
                            },
                            ScenarioResult = simulationResult // Assuming the simulation result is directly assignable
                        }
                    },

                    ActiveScenario = new Scenario
                    {
                        ScenarioParameters = new ScenarioParameters
                        {
                            CurrentSavings = planRequest.ScenarioParameters.CurrentSavings,
                            MonthlyNewInvestment = planRequest.ScenarioParameters.MonthlyNewInvestment,
                            RiskProfile = new RiskProfile
                            {
                                ConservativePercent = planRequest.ScenarioParameters.RiskProfile.ConservativePercent,
                                ModeratePercent = planRequest.ScenarioParameters.RiskProfile.ModeratePercent,
                                AggressivePercent = planRequest.ScenarioParameters.RiskProfile.AggressivePercent
                            },
                            YearlyIncreaseInInvestment = planRequest.ScenarioParameters.YearlyIncreaseInInvestment,
                            EngineParameter = activeEngineParameter // Assign the active engine parameters
                        },
                        ScenarioResult = simulationResult // Assuming the simulation result is directly assignable
                    },
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.UtcNow
                };


                await _plansCollection.InsertOneAsync(newPlan);

                // Get user
                var user = await _usersCollection
                    .Find(u => u.Id == newPlan.UserId)
                    .FirstOrDefaultAsync();

                if(user == null)
                {
                    throw new Exception("User's profile couldn't be updated!");
                }
                var planIds = user.PlanIds;
                var updatedPlanIds = planIds.Append(newPlan.Id).ToList();
                // Update user's planIds list
                var updateDefinition = Builders<User>.Update
                        .Set(c => c.PlanIds, updatedPlanIds)
                        .Set(c=>c.ActivePlanId, newPlan.Id);

                await _usersCollection.UpdateOneAsync(
                    Builders<User>.Filter.Eq(c => c.Id, newPlan.UserId),
                    updateDefinition
                );

                return Ok(new { message = "Plan created successfully.", planId = newPlan.Id });
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new { message = "An error occurred while creating the plan.", error = ex.Message });
            }
        }
    }
}
