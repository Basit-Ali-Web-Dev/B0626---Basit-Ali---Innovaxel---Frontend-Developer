function ExpenseItem({ onDelete, item }) {
  return (
    <div className="expense-item">
      <span>{item.title}</span>
      <span>💲{item.amount}</span>
      <span onClick={() => onDelete(item.id)}>❌</span>
    </div> 
  );
}

export default ExpenseItem;
