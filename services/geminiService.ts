
import { GoogleGenAI } from "@google/genai";
import { ExpenseCategories, ExpenseCategory } from '../types';

let ai: GoogleGenAI | null = null;

const getAi = () => {
  if (!ai) {
    if (process.env.API_KEY) {
      ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } else {
      console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
    }
  }
  return ai;
};

export const suggestCategory = async (description: string): Promise<ExpenseCategory | null> => {
  const genAI = getAi();
  if (!genAI) {
    return null;
  }

  const prompt = `Given the transaction description "${description}", suggest the most relevant category from the following list: ${ExpenseCategories.join(', ')}. Respond with only the category name.`;

  try {
    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const category = response.text.trim();
    
    if (ExpenseCategories.includes(category as ExpenseCategory)) {
        return category as ExpenseCategory;
    }
    return null;

  } catch (error) {
    console.error("Error suggesting category:", error);
    return null;
  }
};
