import { useState, useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { fmt, fmtDate } from "../components/SharedUI";

export default function Transactions() {
  const { transactions, deleteTransaction } = useFinance();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort,   setSort]   = useState("date-desc");

  const filtered = useMemo(() => {
    let list = transactions;
    if (filter !== "all")  list = list.filter((t) => t.type === filter);
    if (search) list = list.filter((t) =>
      t.desc.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "date-desc") list = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
    if (sort === "date-asc")  list = [...list].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (sort === "amt-desc")  list = [...list].sort((a, b) => b.amount - a.amount);
    if (sort === "amt-asc")   list = [...list].sort((a, b) => a.amount - b.amount);
    return list;
  }, [transactions, filter, search, sort]);

  const netTotal = filtered.reduce((s, t) => s + (t.type === "income" ? t.amount : -t.amount), 0);

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl border border-gray-100">
        {/* Controls */}
        <div className="p-5 border-b border-gray-50 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              type="text" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions…"
              className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
            />
          </div>
          {/* Filter Buttons */}
          <div className="flex gap-2">
            {[["all","All"],["income","💚 Income"],["expense","🔴 Expense"]].map(([v,l]) => (
              <button key={v} onClick={() => setFilter(v)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === v
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}>
                {l}
              </button>
            ))}
          </div>
          {/* Sort */}
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-emerald-400 bg-white text-gray-600">
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amt-desc">Highest Amount</option>
            <option value="amt-asc">Lowest Amount</option>
          </select>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
          <div className="col-span-5">Description</div>
          <div className="col-span-2 hidden md:block">Category</div>
          <div className="col-span-2 hidden sm:block">Date</div>
          <div className="col-span-2 text-right">Amount</div>
          <div className="col-span-1" />
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-50">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">🔍</div>
              <div className="font-semibold">No transactions found</div>
            </div>
          ) : (
            filtered.map((t, i) => (
              <div
                key={t.id}
                className="grid grid-cols-12 px-5 py-3.5 items-center hover:bg-gray-50 transition-colors group animate-slideLeft"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                {/* Desc */}
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                    t.type === "income" ? "bg-emerald-50" : "bg-red-50"
                  }`}>
                    {t.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-900 text-sm truncate">{t.desc}</div>
                    <div className="text-xs text-gray-400 md:hidden">{t.category}</div>
                  </div>
                </div>
                {/* Category */}
                <div className="col-span-2 hidden md:block">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    t.type === "income"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-600"
                  }`}>
                    {t.category}
                  </span>
                </div>
                {/* Date */}
                <div className="col-span-2 hidden sm:block text-sm text-gray-400">
                  {fmtDate(t.date)}
                </div>
                {/* Amount */}
                <div className={`col-span-2 text-right font-black text-sm ${
                  t.type === "income" ? "text-emerald-600" : "text-red-500"
                }`}>
                  {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
                </div>
                {/* Delete */}
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-500 text-red-400 hover:text-white flex items-center justify-center transition-all text-xs"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
          <span>{filtered.length} transactions</span>
          <span className="font-semibold">
            Net:{" "}
            <span className={netTotal >= 0 ? "text-emerald-600" : "text-red-500"}>
              {netTotal >= 0 ? "+" : "−"}{fmt(Math.abs(netTotal))}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
