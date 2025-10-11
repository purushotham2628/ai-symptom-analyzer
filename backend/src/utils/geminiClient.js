import { GoogleGenerativeAI } from '@google/generative-ai'

class GeminiClient {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY environment variable is required')
    }

    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    this.model = this.genAI.getGenerativeModel({ model: 'models/gemini-2.5-flash' })
  }

  // Generate content with automatic retry on quota errors
  async generateContent(prompt, maxRetries = 3) {
    let attempt = 0
    while (attempt < maxRetries) {
      try {
        const result = await this.model.generateContent(prompt)
        const response = await result.response
        return await response.text()
      } catch (error) {
        // Detect quota error
        if (error.message.includes('429') || (error.code === 429)) {
          attempt++
          const retryAfter = error?.details?.[0]?.retryDelay
            ? parseInt(error.details[0].retryDelay.replace('s', '')) * 1000
            : 5000 // default 5s
          console.warn(`Quota exceeded. Retrying in ${retryAfter / 1000}s (Attempt ${attempt}/${maxRetries})`)
          await new Promise(resolve => setTimeout(resolve, retryAfter))
        } else {
          console.error('Gemini API error:', error)
          throw new Error('Failed to generate content from Gemini API')
        }
      }
    }
    throw new Error(`Failed after ${maxRetries} retries due to quota limits`)
  }

  createSymptomAnalysisPrompt(symptoms, age, gender) {
    return `
You are a medical AI assistant. Analyze the following symptoms and provide a structured response in JSON format.

Patient Information:
- Symptoms: ${symptoms}
${age ? `- Age: ${age}` : ''}
${gender ? `- Gender: ${gender}` : ''}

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
7. Consider age and gender in your analysis if provided
8. Focus on common conditions first, then rare ones
9. Emphasize when immediate medical attention is needed

Analyze the symptoms and respond with valid JSON only.
`
  }

  parseAnalysisResponse(responseText) {
    try {
      // Clean the response text to extract JSON
      const jsonMatch = responseText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0])
        return this.validateAnalysis(analysis)
      } else {
        throw new Error('No valid JSON found in response')
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError)
      return this.getFallbackAnalysis()
    }
  }

  validateAnalysis(analysis) {
    const validatedAnalysis = {
      possibleConditions: Array.isArray(analysis.possibleConditions)
        ? analysis.possibleConditions.slice(0, 5)
        : [],
      severity: ['low', 'medium', 'high'].includes(analysis.severity)
        ? analysis.severity
        : 'medium',
      urgency: ['low', 'medium', 'high'].includes(analysis.urgency)
        ? analysis.urgency
        : 'medium',
      recommendations: Array.isArray(analysis.recommendations)
        ? analysis.recommendations.slice(0, 6)
        : [],
      disclaimer: typeof analysis.disclaimer === 'string'
        ? analysis.disclaimer
        : "This analysis is for informational purposes only and should not replace professional medical advice."
    }

    // Validate each condition
    validatedAnalysis.possibleConditions = validatedAnalysis.possibleConditions
      .filter(condition =>
        condition &&
        typeof condition.name === 'string' &&
        typeof condition.description === 'string'
      )
      .map(condition => ({
        name: condition.name.trim(),
        description: condition.description.trim(),
        probability: typeof condition.probability === 'number'
          ? Math.min(Math.max(condition.probability, 0), 100)
          : 50
      }))

    // Ensure at least one condition exists
    if (validatedAnalysis.possibleConditions.length === 0) {
      validatedAnalysis.possibleConditions.push({
        name: "General Health Concern",
        description: "Based on the symptoms provided, further medical evaluation is recommended.",
        probability: 50
      })
    }

    // Ensure basic recommendations
    if (validatedAnalysis.recommendations.length === 0) {
      validatedAnalysis.recommendations = [
        "Consult with a healthcare professional for proper diagnosis",
        "Monitor symptoms and seek immediate care if they worsen"
      ]
    }

    return validatedAnalysis
  }

  getFallbackAnalysis() {
    return {
      possibleConditions: [
        {
          name: "General Health Concern",
          description: "Based on the symptoms provided, further medical evaluation is recommended.",
          probability: 50
        }
      ],
      severity: "medium",
      urgency: "medium",
      recommendations: [
        "Consult with a healthcare professional for proper diagnosis",
        "Monitor symptoms and seek immediate care if they worsen",
        "Keep a symptom diary to track changes",
        "Ensure adequate rest and hydration"
      ],
      disclaimer: "This analysis is for informational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for proper diagnosis and treatment."
    }
  }
}

export default new GeminiClient()
