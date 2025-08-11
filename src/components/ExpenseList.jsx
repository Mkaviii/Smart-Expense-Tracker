export default function ExpenseList({ entries, onDelete }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-bold mb-2">Entries</h2>
      {entries.length === 0 ? (
        <p className="text-gray-500">No entries found.</p>
      ) : (
        <ul className="divide-y">
          {entries.map((e) => (
            <li
              key={e.id}
              className="py-2 flex justify-between items-center"
            >
              <div>
                <p className="font-medium">
                  {e.type === "income" ? "+" : "-"}₹{e.amount} — {e.category}
                </p>
                <p className="text-sm text-gray-500">
                  {e.date} — {e.note}
                </p>
              </div>
              <button
                onClick={() => onDelete(e.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
