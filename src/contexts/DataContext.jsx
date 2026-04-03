import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialTransactions } from '../data';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (saved) return JSON.parse(saved);
    return initialTransactions;
  });

  const [role, setRole] = useState('viewer'); // viewer | admin
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('finance_theme');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addTransaction = (txn) => {
    setTransactions([{ ...txn, id: Date.now().toString() }, ...transactions]);
  };

  const editTransaction = (updatedTxn) => {
    setTransactions(transactions.map(t => t.id === updatedTxn.id ? updatedTxn : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <DataContext.Provider value={{
      transactions,
      addTransaction,
      editTransaction,
      deleteTransaction,
      role,
      setRole,
      theme,
      toggleTheme
    }}>
      {children}
    </DataContext.Provider>
  );
};
