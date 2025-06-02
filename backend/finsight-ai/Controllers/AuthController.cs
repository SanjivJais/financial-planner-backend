using finsight_ai.Data;
using finsight_ai.Models.DTOs.Auth;
using finsight_ai.Models.Entities;
using finsight_ai.Utilities;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace finsight_ai.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IMongoCollection<User> _usersCollection;
        private readonly JwtHandler _jwtHandler;
        public AuthController(MongoDbService dbService, JwtHandler jwtHandler)
        {
            _usersCollection = dbService.Database?.GetCollection<User>("users");
            _jwtHandler = jwtHandler;
        }


        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequestDTO registerRequest)
        {
            try
            {
                if(string.IsNullOrWhiteSpace(registerRequest.Email) ||
                   string.IsNullOrWhiteSpace(registerRequest.Password))
                {
                    return BadRequest(new { message = "Email and Password are required." });
                }

                var existingUserByEmail = await _usersCollection.Find(u => u.Email == registerRequest.Email).FirstOrDefaultAsync();
                if (existingUserByEmail != null)
                    return Conflict(new { message = "User with this email already exists." });

                // Hashing the password before saving (implementing proper hashing)
                var hashedPass = BCrypt.Net.BCrypt.HashPassword(registerRequest.Password);

                var newUser = new User
                {
                    Email = registerRequest.Email,
                    Name = registerRequest.Name,
                    PasswordHash = hashedPass,
                };

                await _usersCollection.InsertOneAsync(newUser);

                return Ok();
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, new { message = "An error occurred while processing your request.", error = ex.Message });
            }

        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequestDTO loginRequest)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(loginRequest.Email) || string.IsNullOrWhiteSpace(loginRequest.Password))
                    return BadRequest(new { message = "Email and password are required." });
                var user = await _usersCollection.Find(u => u.Email == loginRequest.Email).FirstOrDefaultAsync();
                if (user == null)
                    return NotFound(new { message = "Invalid credentials." });
                if (!BCrypt.Net.BCrypt.Verify(loginRequest.Password, user.PasswordHash))
                    return Unauthorized(new { message = "Invalid credentials." });
                // Generate JWT token
                var token = _jwtHandler.GenerateJwtToken(user);

                var response = new LoginResponseDTO
                {
                    Id = user.Id,
                    Email = user.Email,
                    Name = user.Name,
                    BirthYear = user.BirthYear,
                    FinancialGoals = user.FinancialGoals,
                    ActiveFinancialScenario = user.ActiveFinancialScenario,
                    SimulationResults = user.SimulationResults,
                    CreatedAt = user.CreatedAt,
                    UpdatedAt = user.UpdatedAt,
                    Token = token
                };

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal Server Error", error = ex.Message });
            }
        }
    }
}
