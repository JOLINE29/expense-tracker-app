import React from 'react';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="expense-list">
      <h2>Recent Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet. Add your first expense!</p>
      ) : (
        expenses.map(expense => (
          <div key={expense._id} className="expense-item">
            <div className="expense-info">
              <h4>{expense.description}</h4>
              <p>{expense.category} • {formatDate(expense.date)}</p>
            </div>
            <div>
              <span className="expense-amount">${expense.amount.toFixed(2)}</span>
              <button 
                className="delete-btn"
                onClick={() => onDeleteExpense(expense._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ExpenseList;