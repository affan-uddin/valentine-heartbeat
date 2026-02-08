
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLoveNote = async (context?: string): Promise<string> => {
  try {
    const prompt = context 
      ? `Generate a very short, poetic, and intimate love message for a partner. Context: ${context}. Keep it under 15 words.`
      : "Generate a very short, cute, and heartfelt Valentine's Day love whisper. Keep it under 10 words.";

    // Using gemini-3-flash-preview for basic text tasks as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a romantic poet writing sweet nothings for couples in love.",
        temperature: 0.9,
      },
    });

    // Access text property directly as per @google/genai documentation
    return response.text?.trim() || "My heart beats for you.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Distance can't keep us apart.";
  }
};
