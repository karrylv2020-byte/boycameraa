import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT, POSES } from "../constants";

let client: GoogleGenAI | null = null;

// Helper to check if API key exists
export const hasApiKey = (): boolean => {
  const key = process.env.API_KEY;
  return !!key && key.length > 0;
};

const getClient = () => {
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return client;
};

export const suggestPoseFromImage = async (base64Image: string): Promise<string> => {
  try {
    const ai = getClient();
    
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', 
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: SYSTEM_PROMPT,
          },
        ],
      },
    });

    const text = response.text?.trim();
    console.log("Gemini suggested:", text);

    // Validate if the returned text matches one of our IDs
    const matchedPose = POSES.find(p => p.id === text);
    
    return matchedPose ? matchedPose.id : 'casual_standing'; // Fallback

  } catch (error) {
    console.error("Error getting pose suggestion:", error);
    // Return a random pose on error as a fallback feature
    const randomIndex = Math.floor(Math.random() * POSES.length);
    return POSES[randomIndex].id;
  }
};