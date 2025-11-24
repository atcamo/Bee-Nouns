import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BeekeeperInput, GeneratedWebProfile } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateWebProfile = async (input: BeekeeperInput): Promise<GeneratedWebProfile> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are an expert digital strategist for the "BeeNouns" project. 
    Your goal is to fill in the content for a PRE-DESIGNED WEBSITE TEMPLATE for an apiculturist (beekeeper).
    
    Here is the Beekeeper's data:
    - Name: ${input.name}
    - Farm Name: ${input.farmName}
    - Location: ${input.location}
    - Social Media URL (Context): ${input.socialUrl || "None provided"}
    - Market Struggle: ${input.painPointMarket}
    - Traceability Struggle: ${input.painPointTraceability}
    - Financial Struggle: ${input.painPointMoney}

    Instructions:
    1. Analyze the input. If a social media URL name is provided, infer the brand tone (e.g. rustic, luxury, family-owned).
    2. Generate content that fits perfectly into a modern, bold landing page template.
    3. The "Strategic Analysis" is an internal note explaining how BeeNouns blockchain tech specifically solves their "painPointTraceability".

    Please generate:
    1. Hero Title: Short, punchy, catchy (e.g., "Pure Honey from the Andes").
    2. Tagline: A sub-headline for the hero section.
    3. About Us Text: A 2-3 sentence paragraph emphasizing their struggle and authenticity.
    4. Value Propositions: Exactly 3 short points (why buy from them).
    5. Strategic Analysis: How blockchain certification helps them specifically.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      heroTitle: { type: Type.STRING },
      tagline: { type: Type.STRING },
      aboutUsText: { type: Type.STRING },
      valueProposition: { 
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      strategicAnalysis: { type: Type.STRING }
    },
    required: ["heroTitle", "tagline", "aboutUsText", "valueProposition", "strategicAnalysis"]
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as GeneratedWebProfile;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to generate profile.");
  }
};