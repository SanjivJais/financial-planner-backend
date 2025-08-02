using Amazon.Lambda;
using Amazon.Lambda.Model;
using finsight_ai.Models.DTOs.Plan;
using finsight_ai.Models.Entities;
using System.Text.Json;

namespace finsight_ai.Services
{

    public interface ILambdaSimulationService
    {
        Task<ScenarioResult> RunSimulationAsync(SimulationInputDTO input);
    }

    public class LambdaSimulationService: ILambdaSimulationService
    {
        private readonly IAmazonLambda _lambdaClient;
        private readonly string _functionName;

        public LambdaSimulationService(IConfiguration configuration)
        {
            var region = Amazon.RegionEndpoint.GetBySystemName(configuration["AWS:Region"]);

            _lambdaClient = new AmazonLambdaClient(
                configuration["AWS:AccessKey"],
                configuration["AWS:SecretKey"],
                region
            );
            _functionName = configuration["AWS:LambdaFunctionName"]
                ?? throw new ArgumentNullException("AWS:LambdaFunctionName", "Lambda function name is not configured.");
        }

        public async Task<ScenarioResult> RunSimulationAsync(SimulationInputDTO input)
        {
            // Create JsonSerializerOptions to enforce camelCase when SENDING data.
            var serializerOptions = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            };

            // Wrap the input in a body property to match the Lambda function's expected format
            var lambdaPayload = new { body = JsonSerializer.Serialize(input, serializerOptions) };

            var invokeRequest = new InvokeRequest
            {
                FunctionName = _functionName,
                LogType = LogType.Tail,
                Payload = JsonSerializer.Serialize(lambdaPayload, serializerOptions)
            };

            InvokeResponse response = await _lambdaClient.InvokeAsync(invokeRequest);

            if (response.StatusCode != 200)
            {
                // Handle invocation error
                throw new Exception("Error invoking Lambda function.");
            }

            // The response payload is a stream, so we need to read it
            using var streamReader = new StreamReader(response.Payload);
            string responsePayload = await streamReader.ReadToEndAsync();

            // Create a JsonSerializerOptions object to handle case-insensitivity.
            var desrializerOptions = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            };

            // The Lambda handler wraps the actual result in a body property with a statusCode.
            // We need to parse this outer structure first.
            var lambdaResponse = JsonSerializer.Deserialize<LambdaResponseWrapper>(responsePayload, desrializerOptions);

            if (lambdaResponse.StatusCode != 200)
            {
                // Handle error returned from within the Lambda function logic
                throw new Exception($"Lambda function returned an error: {lambdaResponse.Body}");
            }

            // Now deserialize the actual body content into your output DTO
            var simulationResult = JsonSerializer.Deserialize<ScenarioResult>(lambdaResponse.Body, desrializerOptions);

            return simulationResult;
        }
    }

    // A helper class to deserialize the Lambda's HTTP-like response structure
    public class LambdaResponseWrapper
    {
        public int StatusCode { get; set; }
        public string Body { get; set; }
    }
}
