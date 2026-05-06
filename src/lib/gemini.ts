import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is missing. AI features will not work.");
}

export const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function askBuzz(prompt: string) {
  if (!apiKey) return "I'm offline right now (Missing API Key). Please check your environment variables.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are 'Buzz Assistant', the AI heart of the Buzz social super-app. You are energetic, helpful, and social-media savvy. You can help with writing posts, explaining features, or just chatting. KEEP YOUR RESPONSES CONCISE AND ENGAGING.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Oops, my circuits got buzzed! Try asking again later.";
  }
}
