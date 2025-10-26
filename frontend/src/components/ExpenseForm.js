import React, { useState } from 'react';

const ExpenseForm = ({ onAddExpense }) => {
  const [expense, setExpense] = useState({
    amount: '',
    category: '',
    description: ''
  });

  const categories = [
    'Food', 'Transportation', 'Entertainment', 'Shopping', 
    'Bills', 'Healthcare', 'Education', 'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (expense.amount && expense.category && expense.description) {
      onAddExpense({
        ...expense,
        amount: parseFloat(expense.amount)
      });
      setExpense({ amount: '', category: '', description: '' });
    }
  };

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="expense-form">
      <h2>Add New Expense</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Amount ($)</label>
          <input
            type="number"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            step="0.01"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={expense.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            name="description"
            value={expense.description}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" className="btn">Add Expense</button>
      </form>
    </div>
  );
};

export default ExpenseForm;