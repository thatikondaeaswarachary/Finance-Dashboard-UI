import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import TransactionModal from './TransactionModal';

const Transactions = () => {
  const { transactions, role, deleteTransaction } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTxn, setEditingTxn] = useState(null);

  const filtered = transactions.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === 'all' || t.type === filterType;
    return matchSearch && matchType;
  });

  const handleEdit = (t) => {
    setEditingTxn(t);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTxn(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="animate-slide-in flex flex-col gap-6">
      <div className="glass-panel">
        <div className="flex flex-col md:flex-row justify-between justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-primary rounded" style={{ padding: '0.25rem' }}>
              <Search size={20} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search transactions..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', background: 'transparent' }}
              />
            </div>
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {role === 'admin' && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <Plus size={20} /> Add Transaction
            </button>
          )}
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Type</th>
                {role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td className="font-500">{t.name}</td>
                  <td>{t.category}</td>
                  <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>
                    {t.type === 'income' ? '+' : '-'}${Number(t.amount).toLocaleString()}
                  </td>
                  <td>
                    <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {t.type}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(t)} className="text-muted" title="Edit">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(t.id)} className="text-danger" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              )) : (
                <tr>
                  <td colSpan={role === 'admin' ? 6 : 5} className="text-center text-muted" style={{ padding: '2rem' }}>
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <TransactionModal 
          txn={editingTxn} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default Transactions;
