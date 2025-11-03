import React from 'react';

interface BalanceSummaryProps {
  income: number;
  expense: number;
  savings: number;
  investment: number;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
    }).format(amount);
};

const BalanceCard: React.FC<{ title: string; amount: number; colorClass: string }> = ({ title, amount, colorClass }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex flex-col items-center justify-center transition-transform hover:scale-105">
    <h2 className="text-lg font-medium text-gray-500 dark:text-gray-400">{title}</h2>
    <p className={`text-3xl font-bold ${colorClass}`}>{formatCurrency(amount)}</p>
  </div>
);

const BalanceSummary: React.FC<BalanceSummaryProps> = ({ income, expense, savings, investment }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
      <BalanceCard title="Total Income" amount={income} colorClass="text-green-500" />
      <BalanceCard title="Total Expense" amount={expense} colorClass="text-red-500" />
      <BalanceCard title="Total Investment" amount={investment} colorClass="text-purple-500" />
      <BalanceCard title="Monthly Savings" amount={savings} colorClass={savings >= 0 ? 'text-blue-500' : 'text-red-500'} />
    </div>
  );
};

export default BalanceSummary;