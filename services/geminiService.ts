
import { GoogleGenAI } from "@google/genai";

// Always initialize with the exact process.env.API_KEY named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhancePropertyDescription = async (details: {
  title: string;
  type: string;
  rooms: number;
  area: number;
  location: string;
}) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a compelling, professional real estate description for a ${details.rooms}-room ${details.type} located in ${details.location}. 
      The area is ${details.area} sqft. The title is "${details.title}". 
      Make it sound luxurious and inviting. Keep it under 150 words.`,
    });
    // Access response.text property directly (not as a method)
    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("AI Generation failed", error);
    return "Error generating description. Please write manually.";
  }
};

export const getMarketInsights = async (city: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short 2-sentence market insight for real estate in ${city} for 2024.`,
    });
    // Access response.text property directly
    return response.text || "Market stable with growth potential.";
  } catch (error) {
    return "Local market data currently unavailable.";
  }
};
