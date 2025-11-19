import { GoogleGenAI, Type } from "@google/genai";
import { ResearchDomain, ResearchIdea } from "../types";
import { INITIAL_PROMPT_SYSTEM } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not defined.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateIdeas = async (
  selectedDomains: ResearchDomain[]
): Promise<ResearchIdea[]> => {
  const ai = getClient();
  
  // Use gemini-3-pro-preview for complex reasoning
  const modelId = "gemini-3-pro-preview";

  const domainString = selectedDomains.join(", ");
  
  const prompt = `Generate 3 novel, high-impact research ideas for the following domains: ${domainString}. 
  
  For each idea, provide:
  1. A catchy, scientific Title.
  2. The Domain (pick one from the list provided).
  3. The Problem being addressed (real water challenge).
  4. Specific Study Area Type (e.g., Tropical Peatland, Monsoon Urban Catchment).
  5. Main Dataset/Technology (e.g., SWOT, GEDI, Physics-Informed NN).
  6. The Scientific Gap & Novelty (why is this unique?).
  7. Feasibility Note (specifically for Sri Lanka or similar developing tropical regions).`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: INITIAL_PROMPT_SYSTEM,
        // Using a high thinking budget for deep reasoning, max for pro is 32k but let's use moderate to keep it responsive
        // Actually, let's rely on standard reasoning without explicit thinking budget unless necessary, 
        // as latency might be high. But for "Novel" ideas, standard inference on Pro is usually good.
        // To ensure JSON, we use responseSchema.
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ideas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  domain: { type: Type.STRING },
                  problemStatement: { type: Type.STRING },
                  studyArea: { type: Type.STRING },
                  technology: { type: Type.STRING },
                  scientificGap: { type: Type.STRING },
                  feasibility: { type: Type.STRING },
                },
                required: ["title", "domain", "problemStatement", "studyArea", "technology", "scientificGap", "feasibility"],
              },
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];

    const data = JSON.parse(text);
    
    // Add simple IDs
    return data.ideas.map((idea: any, index: number) => ({
      ...idea,
      id: `idea-${Date.now()}-${index}`,
    }));

  } catch (error) {
    console.error("Error generating research ideas:", error);
    throw error;
  }
};