import { Pie, Bar } from "react-chartjs-2";

export default function Charts({ entries }) {
  const categoryTotals = {};
  let totalIncome = 0;
  let totalExpense = 0;

  entries.forEach((e) => {
    if (!categoryTotals[e.category]) categoryTotals[e.category] = 0;
    categoryTotals[e.category] += e.amount;
    if (e.type === "income") totalIncome += e.amount;
    else totalExpense += e.amount;
  });

  const pieData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: ["#60a5fa", "#fbbf24", "#f87171", "#34d399", "#a78bfa"],
      },
    ],
  };

  const barData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Amount",
        data: [totalIncome, totalExpense],
        backgroundColor: ["#34d399", "#f87171"],
      },
    ],
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 mt-4">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">Category Breakdown</h3>
        <Pie data={pieData} />
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">Income vs Expense</h3>
        <Bar data={barData} />
      </div>
    </div>
  );
}
