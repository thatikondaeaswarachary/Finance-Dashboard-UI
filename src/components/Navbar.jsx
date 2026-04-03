import React from 'react';
import { useData } from '../contexts/DataContext';
import { Moon, Sun, User, Shield } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const { role, setRole, theme, toggleTheme } = useData();

  return (
    <header className="header">
      <div className="flex items-center gap-4">
        <div className="btn-icon icon-blue">
          <Shield size={24} />
        </div>
        <div>
          <h1 className="text-xl">FinDash</h1>
          <span className="text-sm text-muted">Personal Finance Hub</span>
        </div>
      </div>

      <nav className="nav-links">
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={activeTab === 'transactions' ? 'active' : ''} 
          onClick={() => setActiveTab('transactions')}
        >
          Transactions
        </button>
        <button 
          className={activeTab === 'insights' ? 'active' : ''} 
          onClick={() => setActiveTab('insights')}
        >
          Insights
        </button>
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted">Role:</span>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button onClick={toggleTheme} className="btn-icon" title="Toggle Theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
