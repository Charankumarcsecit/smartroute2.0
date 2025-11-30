import { GoogleGenerativeAI } from "@google/generative-ai";

// Using Google Gemini AI for intelligent responses
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw";

// Lazy initialization of Gemini client
let genAI: GoogleGenerativeAI | null = null;

function getGeminiClient() {
  if (!genAI) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  }
  return genAI;
}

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
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: "gemini-pro" });

    const fullPrompt = prompt + "\n\nIMPORTANT: Respond ONLY with valid JSON, no additional text.";
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed;
    }
    
    // Fallback if JSON parsing fails
    return {
      overallRecommendation: `Plan your journey from ${input.origin.name} to ${input.destination.name} (${input.distance.toFixed(1)} km) during daylight hours. Check road conditions and fuel availability before departure.`,
      weatherAdvisory: null,
      safetyTips: [
        "Take regular breaks every 2-3 hours",
        "Keep emergency contact numbers handy",
        "Check your vehicle before starting the journey",
        "Avoid driving during late night hours",
        "Keep water and snacks for the journey"
      ],
      trafficLevel: "moderate",
      estimatedFuelSavings: 0,
      bestTimeToTravel: "Early morning (6 AM - 9 AM) for lighter traffic",
      alternateRoutesSuggestion: "Consider state highways for a more scenic route with less toll charges"
    };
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
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `You are a weather advisor for Indian drivers. Current weather in ${cityName}: ${condition}. Provide a one-sentence driving tip for these conditions.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text() || "Drive safely and stay alert.";
  } catch (error) {
    return "Check weather conditions and drive safely.";
  }
}

export async function handleVoiceQuery(query: string, language: string = 'en') {
  console.log("handleVoiceQuery called with:", { query, language });
  
  try {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: "gemini-pro" });

    const systemContext = `You are a helpful voice assistant for IndiaInfoHub, a smart route planning application for Indian travelers.

Your capabilities include:
- Providing route and navigation information across India
- Finding petrol pumps, hospitals, restaurants, and essential services
- Giving traffic and weather updates
- Offering travel tips specific to Indian roads and cities
- Answering questions about Indian destinations, highways, and travel
- Providing information in ${language === 'en' ? 'English' : 'the user\'s language'}

Keep responses:
- Conversational and friendly
- Concise (2-3 sentences maximum)
- Natural for voice interaction
- Practical and actionable for travelers
- Specific to India when relevant

User Query: ${query}

Provide a helpful, conversational response:`;

    console.log("Making Gemini API call...");
    const result = await model.generateContent(systemContext);
    const response = await result.response;
    const text = response.text();
    
    console.log("Gemini response received:", text);
    return text || "I'm here to help with your travel needs across India. How can I assist you?";
  } catch (error: any) {
    console.error("Gemini Voice Query error:", error?.message || error);
    
    // Provide intelligent fallback based on query
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("route") || lowerQuery.includes("navigate") || lowerQuery.includes("plan")) {
      return "I can help you plan routes! Use the Route Planner to find the best path between any two cities in India with AI-powered recommendations.";
    }
    if (lowerQuery.includes("petrol") || lowerQuery.includes("fuel")) {
      return "I can find petrol pumps near you. Just say 'find petrol pump' and I'll show you the nearest options.";
    }
    if (lowerQuery.includes("hospital") || lowerQuery.includes("emergency")) {
      return "For medical emergencies, I can locate nearby hospitals. Say 'find hospital' for immediate assistance.";
    }
    if (lowerQuery.includes("food") || lowerQuery.includes("restaurant")) {
      return "Looking for food? I can help you find restaurants and dhabas along your route.";
    }
    
    return "I'm your IndiaInfoHub assistant. I can help you plan routes, find petrol pumps, hospitals, restaurants, and provide travel guidance across India. What would you like to know?";
  }
}

