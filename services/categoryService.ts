
import { ExpenseCategories, ExpenseCategory } from '../types';

const categoryKeywords: Record<ExpenseCategory, string[]> = {
    "Food & Drink": ["food", "restaurant", "coffee", "lunch", "dinner", "meal", "cafe", "bar", "pizza"],
    "Shopping": ["shopping", "clothes", "amazon", "online store", "mall", "apparel", "shoes"],
    "Housing": ["rent", "mortgage", "housing", "lease"],
    "Transportation": ["uber", "lyft", "taxi", "gas", "fuel", "bus", "train", "metro", "subway", "flight"],
    "Entertainment": ["movie", "cinema", "concert", "game", "show", "theatre", "party"],
    "Groceries": ["groceries", "supermarket", "market", "walmart", "costco"],
    "Utilities": ["bill", "electricity", "water", "internet", "phone", "gas bill"],
    "Health": ["health", "doctor", "pharmacy", "medicine", "hospital", "clinic"],
    "Other": [],
};

export const suggestCategoryFromDescription = (description: string): ExpenseCategory | null => {
  const lowerCaseDescription = description.toLowerCase();

  for (const category of ExpenseCategories) {
    if (category === "Other") continue; // Skip 'Other' to check more specific categories first
    const keywords = categoryKeywords[category];
    if (keywords.some(keyword => lowerCaseDescription.includes(keyword))) {
      return category;
    }
  }

  return null;
};
