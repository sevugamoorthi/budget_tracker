import React from 'react';

interface MonthNavigatorProps {
  selectedMonth: Date | null;
  setSelectedMonth: (date: Date | null) => void;
}

const MonthNavigator: React.FC<MonthNavigatorProps> = ({ selectedMonth, setSelectedMonth }) => {
  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value) {
      const [year, month] = event.target.value.split('-').map(Number);
      setSelectedMonth(new Date(year, month - 1));
    } else {
      setSelectedMonth(null);
    }
  };

  const changeMonth = (offset: number) => {
    const current = selectedMonth || new Date();
    setSelectedMonth(new Date(current.getFullYear(), current.getMonth() + offset, 1));
  };
  
  const formattedMonth = selectedMonth 
    ? selectedMonth.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : 'All Time';

  const monthInputValue = selectedMonth 
    ? `${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth() + 1).padStart(2, '0')}`
    : '';

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Previous month">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="relative">
             <input
                type="month"
                value={monthInputValue}
                onChange={handleDateChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
            />
        </div>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Next month">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white text-center sm:text-left order-first sm:order-none">
        Displaying: {formattedMonth}
      </h3>
      <button 
        onClick={() => setSelectedMonth(null)} 
        className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors text-sm"
        disabled={!selectedMonth}
      >
        Show All Time
      </button>
    </div>
  );
};

export default MonthNavigator;
