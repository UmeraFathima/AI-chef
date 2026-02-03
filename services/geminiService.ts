
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateRecipe = async (ingredients: string): Promise<Recipe> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a smart and friendly cooking assistant. Based on these ingredients: "${ingredients}", generate a creative and delicious recipe for two people.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Catchy recipe name" },
          prepTime: { type: Type.STRING, description: "Preparation time" },
          cookTime: { type: Type.STRING, description: "Cooking time" },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                quantity: { type: Type.STRING }
              },
              required: ["item", "quantity"]
            }
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Step-by-step instructions"
          },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Simple tips for taste or health"
          },
          imagePrompt: { 
            type: Type.STRING, 
            description: "A detailed visual description for image generation, e.g., 'A beautifully plated [Recipe Name] on a rustic wooden table, soft morning light'." 
          }
        },
        required: ["name", "prepTime", "cookTime", "ingredients", "instructions", "tips", "imagePrompt"]
      }
    }
  });

  const text = response.text.trim();
  return JSON.parse(text) as Recipe;
};

export const generateRecipeImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `Professional food photography: ${prompt}. High resolution, appetizing, gourmet style.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("Failed to generate image");
  return imageUrl;
};
