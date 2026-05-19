const { OpenAI } = require('openai');

const analyzeComplaint = async (complaintText) => {
  try {
    // We are using the standard openai SDK but overriding the baseURL if using an OpenRouter like service
    // e.g., if using openai/gpt-oss-120b:free, it's typically through OpenRouter.
    // Ensure AI_API_KEY is your OpenRouter key, and you can optionally set AI_BASE_URL.
    const configuration = {
      apiKey: process.env.AI_API_KEY,
    };
    
    // If using OpenRouter
    if (process.env.AI_BASE_URL) {
      configuration.baseURL = process.env.AI_BASE_URL; // e.g. "https://openrouter.ai/api/v1"
    }

    const openai = new OpenAI(configuration);

    const prompt = `You are an AI complaint analyzer. Analyze this complaint and return JSON with:
priority (Low, Medium, High, or Critical),
department (Suggest a relevant department name),
summary (A brief summary of the issue),
response (A drafted auto-response to the user)

Complaint: "${complaintText}"

Return clean JSON only. Do not include markdown formatting or backticks.`;

    const response = await openai.chat.completions.create({
      model: "openai/gpt-oss-120b:free", // using the model specified
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    });

    const aiContent = response.choices[0].message.content.trim();
    // In case the AI still wraps in markdown JSON blocks
    const cleanedContent = aiContent.replace(/^```json/, '').replace(/^```/, '').replace(/```$/, '').trim();
    
    return JSON.parse(cleanedContent);
  } catch (error) {
    console.error("AI Analysis Error: ", error.message);
    // Return fallback values in case of failure
    return {
      priority: "Medium",
      department: "General Review",
      summary: "Could not auto-generate summary due to AI service error.",
      response: "Thank you for your complaint. We will review it shortly."
    };
  }
};

module.exports = {
  analyzeComplaint
};
