
import { GoogleGenAI, Type } from "@google/genai";
import { Contractor, ProjectRoadmap, AIContractorMatch } from "../types";

// Helper to get safe API client
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Generates a comprehensive project roadmap based on a user description.
 */
export const generateProjectRoadmap = async (description: string): Promise<ProjectRoadmap | null> => {
  const ai = getAiClient();
  if (!ai) return null;

  try {
    // Using gemini-3-flash-preview for general text tasks as per guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a detailed construction or 3D modeling project roadmap for: "${description}". 
      Break it down into phases. Estimate costs reasonably for the Indian market in INR (Indian Rupees). 
      Analyze potential risks.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectName: { type: Type.STRING },
            totalDurationWeeks: { type: Type.NUMBER },
            totalEstimatedCost: { type: Type.NUMBER },
            riskAnalysis: { type: Type.STRING },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseName: { type: Type.STRING },
                  durationWeeks: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                  estimatedCost: { type: Type.NUMBER },
                  riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
                },
                required: ["phaseName", "durationWeeks", "description", "estimatedCost", "riskLevel"]
              }
            }
          },
          required: ["projectName", "totalDurationWeeks", "totalEstimatedCost", "phases", "riskAnalysis"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as ProjectRoadmap;
  } catch (error) {
    console.error("Error generating roadmap:", error);
    return null;
  }
};

/**
 * Matches a project description with available contractors.
 */
export const smartMatchContractors = async (
  projectDescription: string, 
  contractors: Contractor[]
): Promise<AIContractorMatch[]> => {
  const ai = getAiClient();
  if (!ai) return [];

  const contractorData = contractors.map(c => ({
    id: c.id,
    name: c.name,
    specialty: c.specialty,
    skills: c.skills,
    location: c.location
  }));

  try {
    // Using gemini-3-flash-preview for general text tasks as per guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this project description: "${projectDescription}".
      Match it against the following JSON list of contractors: ${JSON.stringify(contractorData)}.
      Return a list of matches with a score (0-100) and a brief reasoning for why they fit.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              contractorId: { type: Type.STRING },
              matchScore: { type: Type.NUMBER },
              reasoning: { type: Type.STRING }
            },
            required: ["contractorId", "matchScore", "reasoning"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as AIContractorMatch[];
  } catch (error) {
    console.error("Error matching contractors:", error);
    return [];
  }
};

/**
 * Provides a predictive insight text based on current project stats.
 */
export const getPredictiveInsights = async (roadmap: ProjectRoadmap): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "AI services unavailable.";

    try {
        // Using gemini-3-flash-preview for general text tasks as per guidelines
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Given this project roadmap JSON: ${JSON.stringify(roadmap)}.
            Provide a short, 2-sentence executive summary predicting the biggest potential bottleneck or opportunity for optimization in the context of Indian construction projects.`,
        });
        return response.text || "No insights available.";
    } catch (e) {
        return "Unable to generate insights.";
    }
}
