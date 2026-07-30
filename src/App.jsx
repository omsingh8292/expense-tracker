import React, { useState, useEffect } from 'react';
import ExpenseForm from './Components/ExpenseForm';
import ExpenseList from './Components/ExpenseList';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editItem, setEditItem] = useState(null);

  // Load expenses on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('expenses')) || [];
    setExpenses(stored);
  }, []);

  // Save expenses to localStorage
  const saveExpenses = (updatedExpenses) => {
    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
  };

  // Add or Update Expense
  const handleSaveExpense = (expenseData) => {
    if (editItem) {
      const updated = expenses.map((item) =>
        item.id === editItem.id ? { ...expenseData, id: editItem.id } : item
      );
      saveExpenses(updated);
      setEditItem(null);
    } else {
      const newExpense = { ...expenseData, id: Date.now() };
      saveExpenses([...expenses, newExpense]);
    }
  };

  // Delete Expense
  const handleDeleteExpense = (id) => {
    const updated = expenses.filter((item) => item.id !== id);
    saveExpenses(updated);
  };

  // Edit Expense
  const handleEditExpense = (item) => {
    setEditItem(item);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Expense Tracker</h2>
      <ExpenseForm
        onSaveExpense={handleSaveExpense}
        editItem={editItem}
      />
      <ExpenseList
        expenses={expenses}
        onDelete={handleDeleteExpense}
        onEdit={handleEditExpense}
      />
    </div>
  );
}

export default App;