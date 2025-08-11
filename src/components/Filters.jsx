export default function Filters({
  filterCategory,
  setFilterCategory,
  search,
  setSearch,
  sort,
  setSort,
  minAmount,
  setMinAmount,
  maxAmount,
  setMaxAmount,
}) {
  return (
    <div className="bg-white p-4 rounded shadow mb-4 flex flex-wrap gap-2">
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Categories</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Salary</option>
        <option>Others</option>
      </select>

      <input
        type="text"
        placeholder="Search note..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded"
      />

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="recent">Most Recent</option>
        <option value="amountHigh">Highest Amount</option>
        <option value="amountLow">Lowest Amount</option>
      </select>

      <input
        type="number"
        placeholder="Min Amount"
        value={minAmount}
        onChange={(e) => setMinAmount(e.target.value)}
        className="border p-2 rounded w-28"
      />

      <input
        type="number"
        placeholder="Max Amount"
        value={maxAmount}
        onChange={(e) => setMaxAmount(e.target.value)}
        className="border p-2 rounded w-28"
      />
    </div>
  );
}
