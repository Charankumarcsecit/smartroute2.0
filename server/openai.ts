import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface RouteAnalysisInput {
  origin: {
    name: string;
    state: string;
    lat: number;
    lng: number;
  };
  destination: {
    name: string;
    state: string;
    lat: number;
    lng: number;
  };
  vehicleType: string;
  distance: number;
  duration: number;
}

export async function analyzeRoute(input: RouteAnalysisInput) {
  const prompt = `You are an AI route analyst for India. Analyze this route and provide recommendations.

Route Details:
- From: ${input.origin.name}, ${input.origin.state}
- To: ${input.destination.name}, ${input.destination.state}
- Distance: ${input.distance.toFixed(1)} km
- Estimated Duration: ${input.duration} minutes
- Vehicle: ${input.vehicleType}

Current conditions to consider:
- It's the current season in India
- Traffic patterns typical for the time of day
- Road conditions on major highways connecting these cities

Please provide a JSON response with the following structure:
{
  "overallRecommendation": "A 2-3 sentence recommendation for this journey",
  "weatherAdvisory": "Weather-related advice for the route if any concerns, or null if weather is clear",
  "safetyTips": ["Array of 3-5 safety tips specific to this route"],
  "trafficLevel": "low | moderate | high | severe",
  "estimatedFuelSavings": number in INR if taking recommended route vs alternatives,
  "bestTimeToTravel": "Recommended time window for this journey",
  "alternateRoutesSuggestion": "Brief suggestion about alternative routes if any"
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert route analyst for Indian highways and roads. You provide practical, safety-focused advice for travelers in India. Always respond in valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1024,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    console.error("OpenAI API error:", error);
    // Return fallback response
    return {
      overallRecommendation: `For your journey from ${input.origin.name} to ${input.destination.name}, we recommend taking the fastest route via national highways. Ensure your vehicle is in good condition and carry sufficient water and snacks.`,
      weatherAdvisory: "Check local weather conditions before departure.",
      safetyTips: [
        "Keep your documents handy (license, RC, insurance)",
        "Take breaks every 2-3 hours",
        "Avoid driving during late night hours if possible",
        "Keep emergency numbers saved on your phone",
        "Carry a first-aid kit"
      ],
      trafficLevel: "moderate",
      estimatedFuelSavings: 500,
      bestTimeToTravel: "Early morning (5-7 AM) or late evening (8-10 PM)",
      alternateRoutesSuggestion: "Consider state highways if national highways are congested"
    };
  }
}

export async function getWeatherRecommendation(cityName: string, condition: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a weather advisor for Indian drivers. Provide brief, practical advice."
        },
        {
          role: "user",
          content: `Current weather in ${cityName}: ${condition}. Provide a one-sentence driving tip for these conditions.`
        }
      ],
      max_completion_tokens: 100,
    });

    return response.choices[0].message.content || "Drive safely and stay alert.";
  } catch (error) {
    return "Check weather conditions and drive safely.";
  }
}
