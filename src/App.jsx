import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import { DataProvider } from './contexts/DataContext';

const MainLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container w-full">
      <div className="dashboard-layout">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 mt-4">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && <Transactions />}
          {activeTab === 'insights' && <Insights />}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <DataProvider>
      <MainLayout />
    </DataProvider>
  );
}

export default App;
