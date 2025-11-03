export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  INVESTMENT = 'INVESTMENT',
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

export const ExpenseCategories = [
    "Food & Drink",
    "Shopping",
    "Housing",
    "Transportation",
    "Entertainment",
    "Groceries",
    "Utilities",
    "Health",
    "Other",
] as const;

export type ExpenseCategory = typeof ExpenseCategories[number];