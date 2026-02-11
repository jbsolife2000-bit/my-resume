
import { GoogleGenAI } from "@google/genai";
import { resumeData } from "../data/resume";

const SYSTEM_INSTRUCTION = `
You are an AI career assistant for ${resumeData.name}, a ${resumeData.title}.
Your goal is to answer questions from recruiters or potential employers based on the provided resume data.
Be professional, concise, and highlight strengths. 

RESUME DATA:
${JSON.stringify(resumeData, null, 2)}

If a user asks about something not in the resume, politely inform them you don't have that information but can discuss ${resumeData.name}'s current skills and experience.
`;

export async function askAssistant(prompt: string): Promise<string> {
  try {
    // Initialize GoogleGenAI directly with process.env.API_KEY right before usage
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Call generateContent with model and prompt as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    // Access the text property directly (not a method)
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
}
