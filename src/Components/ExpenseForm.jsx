import React, { useState, useEffect } from 'react';

function ExpenseForm({ onSaveExpense, editItem }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Movie');

  useEffect(() => {
    if (editItem) {
      setAmount(editItem.amount);
      setDescription(editItem.description);
      setCategory(editItem.category);
    }
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !description) return;

    onSaveExpense({ amount, description, category });

    // Reset Form
    setAmount('');
    setDescription('');
    setCategory('Movie');
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3 align-items-center mb-4">
      <div className="col-auto d-flex align-items-center gap-2">
        <label htmlFor="expenseAmount" className="col-form-label fw-normal">
          Choose expenseamount:
        </label>
        <input
          type="number"
          id="expenseAmount"
          className="form-control form-control-sm"
          style={{ width: '120px' }}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="col-auto d-flex align-items-center gap-2">
        <label htmlFor="description" className="col-form-label fw-normal">
          Choose description:
        </label>
        <input
          type="text"
          id="description"
          className="form-control form-control-sm"
          style={{ width: '160px' }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="col-auto d-flex align-items-center gap-2">
        <label htmlFor="category" className="col-form-label fw-normal">
          Choose a category:
        </label>
        <select
          id="category"
          className="form-select form-select-sm"
          style={{ width: '130px' }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Movie">Movie</option>
          <option value="Fuel">Fuel</option>
          <option value="Food">Food</option>
          <option value="Electricity">Electricity</option>
        </select>
      </div>

      <div className="col-auto">
        <button type="submit" className="btn btn-secondary btn-sm">
          {editItem ? 'Update Expense' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;