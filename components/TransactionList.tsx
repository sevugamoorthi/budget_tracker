import React from 'react';
import { Transaction, TransactionType } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  deleteTransaction: (id: string) => void;
}

const getAmountStyle = (type: TransactionType) => {
    switch (type) {
      case TransactionType.INCOME:
        return { color: 'text-green-500', prefix: '+' };
      case TransactionType.EXPENSE:
        return { color: 'text-red-500', prefix: '-' };
      case TransactionType.INVESTMENT:
        return { color: 'text-purple-500', prefix: '-' };
      default:
        return { color: 'text-gray-500', prefix: '' };
    }
};

const TransactionRow: React.FC<{ transaction: Transaction; onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const { color: amountColor, prefix: amountPrefix } = getAmountStyle(transaction.type);

  return (
    <tr className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
      <td scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
        {transaction.description}
      </td>
      <td className="px-6 py-4">
        <span className="bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-gray-700 dark:text-gray-300">
          {transaction.category}
        </span>
      </td>
      <td className="px-6 py-4">
        {new Date(transaction.date).toLocaleDateString()}
      </td>
      <td className={`px-6 py-4 text-right font-semibold ${amountColor}`}>
        {amountPrefix}₹{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </td>
      <td className="px-6 py-4 text-right">
        <button
          onClick={() => onDelete(transaction.id)}
          className="font-medium text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          aria-label={`Delete transaction ${transaction.description}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </td>
    </tr>
  );
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, deleteTransaction }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Transaction History</h2>
      {transactions.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 dark:text-gray-400">No transactions for this period.</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">Add a new transaction or change the date filter.</p>
        </div>
      ) : (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Description
                </th>
                <th scope="col" className="px-6 py-3">
                  Category
                </th>
                <th scope="col" className="px-6 py-3">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-right">
                  Amount
                </th>
                <th scope="col" className="px-6 py-3">
                  <span className="sr-only">Delete</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(transaction => (
                <TransactionRow key={transaction.id} transaction={transaction} onDelete={deleteTransaction} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionList;