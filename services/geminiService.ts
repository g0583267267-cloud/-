import { GoogleGenAI } from "@google/genai";
import { Task, Worker } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const suggestAssignment = async (task: Task, availableWorkers: Worker[]): Promise<string | null> => {
  if (!process.env.API_KEY) {
    console.error("Gemini API key is not configured.");
    return null;
  }
  
  if (availableWorkers.length === 0) {
    return null;
  }

  const workerNames = availableWorkers.map(w => `- ${w.name}`).join('\n');

  const prompt = `
    אתה מנהל תחזוקה מומחה. המשימה שלך היא לשבץ עבודה חדשה לעובד הפנוי המתאים ביותר.
    
    פרטי המשימה החדשה:
    - תיאור: "${task.description}"
    - מיקום: "${task.location}"
    - עדיפות: "${task.priority}"

    עובדים פנויים:
    ${workerNames}

    בהתבסס על פרטי המשימה, איזה עובד יש לשבץ?
    השב עם השם המלא של העובד המוצע בלבד, וללא שום דבר נוסף.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const suggestedName = response.text.trim();
    
    // Validate that the suggested name is one of the available workers
    const isValidSuggestion = availableWorkers.some(w => w.name === suggestedName);
    
    return isValidSuggestion ? suggestedName : null;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return null;
  }
};