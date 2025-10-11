import dotenv from "dotenv";
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeSymptoms = async (req, res) => {
  const { symptoms, age, gender, userId } = req.body;
  const prompt = `
You are a medical AI assistant. Analyze the following symptoms and provide a structured response in JSON format.

Patient Information:
- Symptoms: ${symptoms}
${age ? `- Age: ${age}` : ""}
${gender ? `- Gender: ${gender}` : ""}

Please provide a response in the following JSON structure:
{
  "possibleConditions": [
    {
      "name": "Condition name",
      "description": "Brief description of the condition",
      "probability": "likelihood percentage (number only)"
    }
  ],
  "severity": "low/medium/high",
  "urgency": "low/medium/high",
  "recommendations": [
    "Recommendation 1",
    "Recommendation 2"
  ],
  "disclaimer": "Medical disclaimer text"
}

Important guidelines:
1. Provide 2-4 most likely conditions based on symptoms
2. Be conservative with severity and urgency assessments
3. Always recommend consulting a healthcare professional
4. Include probability estimates (0-100)
5. Provide practical, actionable recommendations
6. Include appropriate medical disclaimers

Analyze the symptoms and respond with valid JSON only.
`;

  const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });
  let attempt = 0;
  const maxRetries = 3;

  while (attempt < maxRetries) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = await response.text();

      // Parse JSON response
      let analysis;
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
      } catch {
        analysis = null;
      }

      if (!analysis) {
        analysis = {
          possibleConditions: [
            {
              name: "General Health Concern",
              description:
                "Based on the symptoms provided, further medical evaluation is recommended.",
              probability: 50,
            },
          ],
          severity: "medium",
          urgency: "medium",
          recommendations: [
            "Consult with a healthcare professional for proper diagnosis",
            "Monitor symptoms and seek immediate care if they worsen",
            "Keep a symptom diary to track changes",
          ],
          disclaimer:
            "This analysis is for informational purposes only and should not replace professional medical advice.",
        };
      }

      // Ensure required fields
      analysis.severity = analysis.severity || "medium";
      analysis.urgency = analysis.urgency || "medium";
      analysis.possibleConditions = analysis.possibleConditions || [];
      analysis.recommendations = analysis.recommendations || [];
      analysis.disclaimer =
        analysis.disclaimer ||
        "This analysis is for informational purposes only and should not replace professional medical advice.";

      return res.json({
        success: true,
        analysis,
        timestamp: new Date().toISOString(),
        ...(userId && { userId }),
      });
    } catch (error) {
      // Check for quota error
      if (error.message.includes("429") || error.code === 429) {
        attempt++;
        // Default retry 5s
        let retryAfter = 5000;

        // Try to extract retryDelay from error details
        if (error.details && Array.isArray(error.details)) {
          const retryInfo = error.details.find(d =>
            d["@type"]?.includes("RetryInfo")
          );
          if (retryInfo && retryInfo.retryDelay) {
            retryAfter = parseFloat(retryInfo.retryDelay.replace("s", "")) * 1000;
          }
        }

        console.warn(
          `Quota exceeded. Retrying in ${retryAfter / 1000}s (Attempt ${attempt}/${maxRetries})`
        );
        await new Promise(resolve => setTimeout(resolve, retryAfter));
      } else {
        console.error("AI analysis error:", error);
        return res.status(500).json({
          success: false,
          error: "Failed to analyze symptoms",
          message:
            process.env.NODE_ENV === "production"
              ? "An error occurred while processing your request"
              : error.message,
        });
      }
    }
  }

  // If retries exhausted
  return res.status(500).json({
    success: false,
    error: "Failed to analyze symptoms",
    message:
      "Quota limit exceeded. Please try again later or upgrade your API plan.",
  });
};
