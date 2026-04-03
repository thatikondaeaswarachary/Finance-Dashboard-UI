import React from 'react';
import { useData } from '../contexts/DataContext';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const { transactions, theme } = useData();

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + Number(curr.amount), 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + Number(curr.amount), 0);
  const balance = totalIncome - totalExpense;

  // Chart Data Processing
  const sortedTxns = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  const dates = [...new Set(sortedTxns.map(t => t.date))].slice(-10); // Last 10 distinct dates
  
  const balanceData = [];
  let currentBalance = balance; // We will just show a trend or daily amounts
  
  // Let's do simple daily income vs expense trend
  const dailyIncome = dates.map(date => 
    sortedTxns.filter(t => t.date === date && t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  );
  const dailyExpense = dates.map(date => 
    sortedTxns.filter(t => t.date === date && t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  );

  const lineChartData = {
    labels: dates,
    datasets: [
      {
        label: 'Income',
        data: dailyIncome,
        borderColor: '#10b981',
        backgroundColor: '#10b981',
        tension: 0.4,
      },
      {
        label: 'Expenses',
        data: dailyExpense,
        borderColor: '#ef4444',
        backgroundColor: '#ef4444',
        tension: 0.4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: theme === 'dark' ? '#f8fafc' : '#0f172a' } },
    },
    scales: {
      x: { ticks: { color: theme === 'dark' ? '#94a3b8' : '#64748b' } },
      y: { ticks: { color: theme === 'dark' ? '#94a3b8' : '#64748b' } }
    }
  };

  // Spending Breakdown
  const expenseTxns = transactions.filter(t => t.type === 'expense');
  const catMap = {};
  expenseTxns.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount); });
  
  const doughnutData = {
    labels: Object.keys(catMap),
    datasets: [{
      data: Object.values(catMap),
      backgroundColor: [
        '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#64748b', '#ef4444', '#14b8a6'
      ],
      borderWidth: 0,
    }]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right', labels: { color: theme === 'dark' ? '#f8fafc' : '#0f172a' } }
    }
  };

  return (
    <div className="animate-slide-in flex flex-col gap-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel flex items-center gap-4">
          <div className="card-icon icon-blue">
            <DollarSign size={28} />
          </div>
          <div>
            <p className="text-sm text-muted">Total Balance</p>
            <h2 className="text-2xl">${balance.toLocaleString()}</h2>
          </div>
        </div>
        
        <div className="glass-panel flex items-center gap-4">
          <div className="card-icon icon-green">
            <TrendingUp size={28} />
          </div>
          <div>
            <p className="text-sm text-muted">Total Income</p>
            <h2 className="text-2xl text-success">+${totalIncome.toLocaleString()}</h2>
          </div>
        </div>

        <div className="glass-panel flex items-center gap-4">
          <div className="card-icon icon-red">
            <TrendingDown size={28} />
          </div>
          <div>
            <p className="text-sm text-muted">Total Expenses</p>
            <h2 className="text-2xl text-danger">-${totalExpense.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ height: '400px' }}>
        <div className="glass-panel flex flex-col h-full">
          <h3 className="mb-4">Income vs Expenses Trend</h3>
          <div className="flex-1" style={{ position: 'relative' }}>
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel flex flex-col h-full">
          <h3 className="mb-4">Spending Breakdown</h3>
          <div className="flex-1" style={{ position: 'relative' }}>
            {Object.keys(catMap).length > 0 ? (
               <Doughnut data={doughnutData} options={doughnutOptions} />
            ) : (
               <div className="flex items-center justify-center h-full text-muted">No expenses yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
