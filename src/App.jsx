import { useState, useEffect } from "react";
import "./chartConfig";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import Charts from "./components/Charts";

export default function App() {
  const [entries, setEntries] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tracker_entries");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tracker_entries", JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    setEntries([entry, ...entries]);
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const filteredEntries = entries
    .filter((e) =>
      filterCategory ? e.category === filterCategory : true
    )
    .filter((e) => e.note.toLowerCase().includes(search.toLowerCase()))
    .filter((e) =>
      minAmount ? e.amount >= parseFloat(minAmount) : true
    )
    .filter((e) =>
      maxAmount ? e.amount <= parseFloat(maxAmount) : true
    )
    .sort((a, b) => {
      if (sort === "recent") return new Date(b.date) - new Date(a.date);
      if (sort === "amountHigh") return b.amount - a.amount;
      if (sort === "amountLow") return a.amount - b.amount;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold text-center mb-4">
        Smart Income & Expense Tracker
      </h1>
      <ExpenseForm onAdd={addEntry} />
      <Filters
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        minAmount={minAmount}
        setMinAmount={setMinAmount}
        maxAmount={maxAmount}
        setMaxAmount={setMaxAmount}
      />
      <ExpenseList entries={filteredEntries} onDelete={deleteEntry} />
      <Charts entries={entries} />
    </div>
  );
}
