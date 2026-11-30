

namespace AINexus.Server.Models
{
    public class ChatRequest
    {
        public string Model { get; set; } = "gpt-4.1-mini";

        public string Prompt { get; set; } = string.Empty;
    }
}
