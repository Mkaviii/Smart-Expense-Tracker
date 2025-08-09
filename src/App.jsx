import React, { useState, useEffect } from "react";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  // Save to localStorage when expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!amount || !date) return alert("Amount and Date are required!");
    const newExpense = {
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      date,
      note,
    };
    setExpenses([...expenses, newExpense]);
    setAmount("");
    setDate("");
    setNote("");
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">💰 Smart Expense Tracker</h1>

      {/* Add Expense Form */}
      <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-lg mb-6">
        <h2 className="text-xl font-semibold mb-4">Add Expense</h2>
        <div className="grid gap-3">
          <input
            type="number"
            placeholder="Amount"
            className="border p-2 rounded w-full"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select
            className="border p-2 rounded w-full"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Others</option>
          </select>
          <input
            type="date"
            className="border p-2 rounded w-full"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="text"
            placeholder="Note (optional)"
            className="border p-2 rounded w-full"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button
            onClick={addExpense}
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Add Expense
          </button>
        </div>
      </div>

      {/* Expense List */}
      <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">Expense List</h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses yet.</p>
        ) : (
          <ul className="divide-y">
            {expenses.map((e) => (
              <li key={e.id} className="flex justify-between items-center py-2">
                <div>
                  <p className="font-medium">
                    ₹{e.amount.toFixed(2)} - {e.category}
                  </p>
                  <p className="text-sm text-gray-500">
                    {e.date} {e.note && `| ${e.note}`}
                  </p>
                </div>
                <button
                  onClick={() => removeExpense(e.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 font-bold text-lg">
          Total: ₹{total.toFixed(2)}
        </div>
      </div>
    </div>
  );
}
