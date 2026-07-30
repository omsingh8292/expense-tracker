import React from 'react';

function ExpenseItem({ item, onDelete, onEdit }) {
  return (
    <li className="mb-2">
      <span className="me-2">
        {item.amount} - {item.category} - {item.description}
      </span>
      <button
        className="btn btn-outline-secondary btn-sm py-0 px-2 me-1"
        onClick={() => onDelete(item.id)}
      >
        Delete Expense
      </button>
      <button
        className="btn btn-outline-secondary btn-sm py-0 px-2"
        onClick={() => onEdit(item)}
      >
        Edit Expense
      </button>
    </li>
  );
}

export default ExpenseItem;