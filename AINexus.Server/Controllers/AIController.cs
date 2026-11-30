/*
using Microsoft.AspNetCore.Mvc;
using AINexus.Server.Models;
namespace AINexus.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AIController : ControllerBase
    {
        [HttpGet("status")]
        public IActionResult GetStatus()
        {
            return Ok(new
            {
                message = "AINexus AI API is running!",
                status = "Online"
            });
        }


        [HttpPost("chat")]
        public IActionResult Chat([FromBody] ChatRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Prompt))
            {
                return BadRequest(new
                {
                    message = "Please enter a prompt."
                });
            }

            return Ok(new
            {
                model = request.Model,
                prompt = request.Prompt,
                message = "Your prompt was successfully received by AINexus."
            });
        }
    }
}*/


using Microsoft.AspNetCore.Mvc;
using AINexus.Server.Models;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

namespace AINexus.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AIController : ControllerBase
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IConfiguration _configuration;

        public AIController(
            IHttpClientFactory httpClientFactory,
            IConfiguration configuration)
        {
            _httpClientFactory = httpClientFactory;
            _configuration = configuration;
        }

        [HttpGet("status")]
        public IActionResult GetStatus()
        {
            return Ok(new
            {
                message = "AINexus AI API is running!",
                status = "Online"
            });
        }

        [HttpPost("chat")]
        public async Task<IActionResult> Chat(
            [FromBody] ChatRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Prompt))
            {
                return BadRequest(new
                {
                    message = "Please enter a prompt."
                });
            }

            var apiKey = _configuration["OpenAI:ApiKey"];

            if (string.IsNullOrWhiteSpace(apiKey))
            {
                return StatusCode(500, new
                {
                    message = "OpenAI API key is not configured."
                });
            }

            try
            {
                var client = _httpClientFactory.CreateClient();

                var openAiRequest = new HttpRequestMessage(
                    HttpMethod.Post,
                    "https://api.openai.com/v1/responses"
                );

                openAiRequest.Headers.Authorization =
                    new AuthenticationHeaderValue("Bearer", apiKey);

                var requestBody = new
                {
                    model = request.Model,
                    input = request.Prompt
                };

                openAiRequest.Content = new StringContent(
                    JsonSerializer.Serialize(requestBody),
                    Encoding.UTF8,
                    "application/json"
                );

                var openAiResponse =
                    await client.SendAsync(openAiRequest);

                var responseContent =
                    await openAiResponse.Content.ReadAsStringAsync();

                if (!openAiResponse.IsSuccessStatusCode)
                {
                    return StatusCode(
                        (int)openAiResponse.StatusCode,
                        new
                        {
                            message = "OpenAI API request failed.",
                            details = responseContent
                        }
                    );
                }

                using var document =
                    JsonDocument.Parse(responseContent);

                string aiResponse = string.Empty;

                if (document.RootElement.TryGetProperty(
                    "output", out var output))
                {
                    foreach (var item in output.EnumerateArray())
                    {
                        if (item.TryGetProperty(
                            "content", out var content))
                        {
                            foreach (var part in content.EnumerateArray())
                            {
                                if (part.TryGetProperty(
                                    "type", out var type) &&
                                    type.GetString() == "output_text")
                                {
                                    aiResponse += part
                                        .GetProperty("text")
                                        .GetString();
                                }
                            }
                        }
                    }
                }

                return Ok(new
                {
                    model = request.Model,
                    prompt = request.Prompt,
                    response = aiResponse
                });
            }
            catch (HttpRequestException)
            {
                return StatusCode(502, new
                {
                    message = "Unable to connect to OpenAI."
                });
            }
        }
    }
}
