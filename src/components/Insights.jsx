import React from 'react';
import { useData } from '../contexts/DataContext';
import { AlertCircle, TrendingDown, ArrowUpRight } from 'lucide-react';

const Insights = () => {
  const { transactions } = useData();

  // Calculate highest spending category
  const expenses = transactions.filter(t => t.type === 'expense');
  const catMap = {};
  expenses.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount); });
  
  let highestCat = '';
  let highestAmount = 0;
  for (const cat in catMap) {
    if (catMap[cat] > highestAmount) {
      highestAmount = catMap[cat];
      highestCat = cat;
    }
  }

  // Monthly Comparison (mocking current vs previous month based on mock data dates)
  // Assuming all data is in October '23, but we'll just show logic
  const currentMonthExp = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const prevMonthExp = 2500; // Mock historical value
  
  const percentageChange = currentMonthExp > 0 
    ? ((currentMonthExp - prevMonthExp) / prevMonthExp * 100).toFixed(1) 
    : 0;

  return (
    <div className="animate-slide-in flex flex-col gap-6">
      <h2 className="text-xl mb-2">Financial Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="btn-icon icon-red">
              <AlertCircle size={24} />
            </div>
            <h3 className="text-lg">Highest Spending Category</h3>
          </div>
          {highestCat ? (
            <div>
              <p className="text-2xl font-600 mb-1">{highestCat}</p>
              <p className="text-muted">${highestAmount.toLocaleString()} spent this period</p>
            </div>
          ) : (
            <p className="text-muted">Not enough data</p>
          )}
        </div>

        <div className="glass-panel flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="btn-icon icon-blue">
              <TrendingDown size={24} />
            </div>
            <h3 className="text-lg">Monthly Comparison</h3>
          </div>
          <div>
            <div className="flex items-end gap-2 mb-1">
              <p className="text-2xl font-600">${currentMonthExp.toLocaleString()}</p>
              <span className={`text-sm mb-1 ${percentageChange > 0 ? 'text-danger' : 'text-success'}`}>
                {percentageChange > 0 ? '+' : ''}{percentageChange}% vs last month
              </span>
            </div>
            <p className="text-muted">Total expenses for the current period.</p>
          </div>
        </div>

        <div className="glass-panel md:col-span-2 flex items-start gap-4" style={{ background: 'var(--accent-primary)', color: 'white' }}>
          <div className="btn-icon" style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white' }}>
            <ArrowUpRight size={24} />
          </div>
          <div>
            <h3 className="text-lg mb-2">Observation</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', lineHeight: '1.5' }}>
              Your spending in <strong>{highestCat || 'Certain categories'}</strong> is higher than average. 
              {percentageChange > 0 
                ? " Overall spending is up this month. Consider reviewing large transactions and setting a stricter budget." 
                : " Great job! You're spending less than last month. Keep up the good habits."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
