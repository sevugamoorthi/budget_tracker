import React, { useState, useCallback } from 'react';
import { Transaction, TransactionType, ExpenseCategories, ExpenseCategory } from '../types';
import { suggestCategory } from '../services/geminiService';

interface AddTransactionFormProps {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const AddTransactionForm: React.FC<AddTransactionFormProps> = ({ addTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState<ExpenseCategory>('Other');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // YYYY-MM-DD
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleDescriptionBlur = useCallback(async () => {
    if (type === TransactionType.EXPENSE && description.trim().length > 3) {
      setIsSuggesting(true);
      try {
        const suggested = await suggestCategory(description);
        if (suggested) {
          setCategory(suggested);
        }
      } finally {
        setIsSuggesting(false);
      }
    }
  }, [description, type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const transactionDescription = type === TransactionType.INCOME ? 'Income' : description;

    if (!transactionDescription || !amount || !date) {
      alert('Please fill in all fields.');
      return;
    }
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      alert('Please enter a valid positive amount.');
      return;
    }

    let transactionCategory: string = category;
    if (type === TransactionType.INCOME) {
        transactionCategory = 'Income';
    } else if (type === TransactionType.INVESTMENT) {
        transactionCategory = 'Investment';
    }

    addTransaction({
      description: transactionDescription,
      amount: numericAmount,
      type,
      category: transactionCategory,
      date: date,
    });

    setDescription('');
    setAmount('');
    setType(TransactionType.EXPENSE);
    setCategory('Other');
    setDate(new Date().toISOString().split('T')[0]);
  };
  
  const buttonBaseClasses = "px-4 py-2 font-semibold rounded-md transition-colors flex-1";
  const activeTypeButton = "bg-blue-600 text-white";
  const inactiveTypeButton = "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600";
  const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-gray-100";

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Add New Transaction</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2 mb-4">
                <button type="button" onClick={() => setType(TransactionType.EXPENSE)} className={`${buttonBaseClasses} ${type === TransactionType.EXPENSE ? activeTypeButton : inactiveTypeButton}`}>Expense</button>
                <button type="button" onClick={() => setType(TransactionType.INCOME)} className={`${buttonBaseClasses} ${type === TransactionType.INCOME ? activeTypeButton : inactiveTypeButton}`}>Income</button>
                <button type="button" onClick={() => setType(TransactionType.INVESTMENT)} className={`${buttonBaseClasses} ${type === TransactionType.INVESTMENT ? activeTypeButton : inactiveTypeButton}`}>Investment</button>
            </div>
            { type !== TransactionType.INCOME && (
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <input
                        type="text"
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onBlur={handleDescriptionBlur}
                        placeholder="e.g., Coffee with friends"
                        className={inputClasses}
                    />
                </div>
            )}
            {type === TransactionType.EXPENSE && (
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                    <div className="relative">
                        <select
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                            className={inputClasses}
                            disabled={isSuggesting}
                        >
                            {ExpenseCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                        {isSuggesting && (
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <svg className="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          </div>
                        )}
                    </div>
                </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Amount</label>
                  <input
                      type="number"
                      id="amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className={inputClasses}
                  />
              </div>
              <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                  <input
                      type="date"
                      id="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputClasses}
                  />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                Add Transaction
            </button>
        </form>
    </div>
  );
};

export default AddTransactionForm;