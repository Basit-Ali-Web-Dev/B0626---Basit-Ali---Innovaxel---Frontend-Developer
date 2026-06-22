import { useState, useRef } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const titleRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !title) return alert("please fill all fields!");
    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };
    onAddExpense(newExpense);
    setAmount("");
    setTitle("");
    titleRef.current.focus();
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      <input
        type="text"
        ref={titleRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Expense Title 💲"
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount 💲"
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
