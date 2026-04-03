import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { categories } from '../data';
import { X } from 'lucide-react';

const TransactionModal = ({ txn, onClose }) => {
  const { addTransaction, editTransaction } = useData();
  const isEdit = !!txn;

  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: categories[0],
    type: 'expense'
  });

  useEffect(() => {
    if (txn) {
      setFormData({
        name: txn.name,
        amount: txn.amount,
        date: txn.date,
        category: txn.category,
        type: txn.type
      });
    }
  }, [txn]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.amount) return;

    if (isEdit) {
      editTransaction({ ...txn, ...formData, amount: Number(formData.amount) });
    } else {
      addTransaction({ ...formData, amount: Number(formData.amount) });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-slide-in" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl">{isEdit ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button onClick={onClose} className="text-muted"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Transaction Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Netflix Subscription"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Amount</label>
              <input 
                type="number" 
                name="amount" 
                value={formData.amount} 
                onChange={handleChange} 
                required 
                min="0" step="0.01"
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Type</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>

          <div className="flex justify-between mt-6 gap-4">
            <button type="button" className="btn w-full" onClick={onClose} style={{ background: 'var(--bg-primary)' }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary w-full">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
