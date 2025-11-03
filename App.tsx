
import React, { useMemo, useCallback, useState, useEffect } from 'react';
import { Transaction, TransactionType } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import BalanceSummary from './components/BalanceSummary';
import AddTransactionForm from './components/AddTransactionForm';
import TransactionList from './components/TransactionList';
import CategoryChart from './components/CategoryChart';
import MonthNavigator from './components/MonthNavigator';

// Add type definition for the BeforeInstallPromptEvent
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

const App: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [selectedMonth, setSelectedMonth] = useState<Date | null>(new Date());
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (!installPrompt) {
      return;
    }
    installPrompt.prompt();
    installPrompt.userChoice.then(() => {
      setInstallPrompt(null);
    });
  };

  const filteredTransactions = useMemo(() => {
    if (!selectedMonth) {
        return transactions; // Show all transactions if no month is selected
    }
    const year = selectedMonth.getFullYear();
    const month = String(selectedMonth.getMonth() + 1).padStart(2, '0');
    const yearMonthPrefix = `${year}-${month}`;

    return transactions.filter(t => t.date.startsWith(yearMonthPrefix));
  }, [transactions, selectedMonth]);

  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredTransactions]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, [setTransactions]);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, [setTransactions]);

  const { income, expense, investment, savings } = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, transaction) => {
        switch (transaction.type) {
          case TransactionType.INCOME:
            acc.income += transaction.amount;
            break;
          case TransactionType.EXPENSE:
            acc.expense += transaction.amount;
            break;
          case TransactionType.INVESTMENT:
            acc.investment += transaction.amount;
            break;
        }
        acc.savings = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, savings: 0, investment: 0 }
    );
  }, [filteredTransactions]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                        Smart Budget Tracker
                    </h1>
                    <p className="mt-1 text-gray-500 dark:text-gray-400">Your personal financial companion.</p>
                </div>
                {installPrompt && (
                    <button 
                        onClick={handleInstallClick} 
                        className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        aria-label="Install App"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span className="hidden sm:inline">Install App</span>
                    </button>
                )}
            </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <MonthNavigator selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} />
        <BalanceSummary income={income} expense={expense} savings={savings} investment={investment} />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <AddTransactionForm addTransaction={addTransaction} />
            <CategoryChart transactions={filteredTransactions} />
          </div>
          <div className="lg:col-span-3">
            <TransactionList transactions={sortedTransactions} deleteTransaction={deleteTransaction} />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm">
        <p>Powered by React and Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
