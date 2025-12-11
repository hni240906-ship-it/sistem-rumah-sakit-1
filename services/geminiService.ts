import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables");
    // In a real app, we'd handle this more gracefully UI-wise
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = () => {
  const ai = getAiClient();
  if (!ai) return null;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.4, // Lower temperature for more deterministic/professional responses
    },
  });
  return chatSession;
};

export const sendMessageStream = async (message: string) => {
  if (!chatSession) {
    initializeChat();
  }
  if (!chatSession) throw new Error("Chat session could not be initialized");

  try {
    const resultStream = await chatSession.sendMessageStream({ message });
    return resultStream;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};
