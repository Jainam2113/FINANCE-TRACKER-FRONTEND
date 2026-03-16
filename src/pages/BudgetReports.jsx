import { useState, useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { fmt, MiniBarChart } from "../components/SharedUI";

// ── Default Budgets ────────────────────────────────────────────
const DEFAULT_BUDGETS = [
  { cat:"Rent",          budget:20000, icon:"🏠" },
  { cat:"Groceries",     budget:5000,  icon:"🛒" },
  { cat:"Food",          budget:4000,  icon:"🍔" },
  { cat:"Transport",     budget:2500,  icon:"🚗" },
  { cat:"Entertainment", budget:2000,  icon:"🎬" },
  { cat:"Health",        budget:2500,  icon:"🏋️" },
  { cat:"Shopping",      budget:5000,  icon:"🛍️" },
  { cat:"Utilities",     budget:3000,  icon:"⚡"  },
];

// ── Budget Page ────────────────────────────────────────────────
export function Budget() {
  const { transactions } = useFinance();
  const [budgets, setBudgets] = useState(DEFAULT_BUDGETS);
  const [editing, setEditing] = useState(null);
  const [newVal,  setNewVal]  = useState("");

  const spent = useMemo(() => {
    const map = {};
    transactions.filter((t) => t.type === "expense").forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return map;
  }, [transactions]);

  const saveEdit = (cat) => {
    const v = parseInt(newVal);
    if (!v || v < 0) return;
    setBudgets((prev) => prev.map((b) => (b.cat === cat ? { ...b, budget: v } : b)));
    setEditing(null);
    setNewVal("");
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgets.map((b, i) => {
          const s    = spent[b.cat] || 0;
          const pct  = Math.min((s / b.budget) * 100, 100);
          const over = s > b.budget;
          const barColor = over ? "#ef4444" : pct > 75 ? "#f59e0b" : "#10b981";

          return (
            <div
              key={b.cat}
              className="bg-white rounded-2xl border border-gray-100 p-5 card-hover animate-fadeInUp"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${
                    over ? "bg-red-50" : "bg-emerald-50"
                  }`}>
                    {b.icon}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{b.cat}</div>
                    <div className="text-xs text-gray-400">Budget: {fmt(b.budget)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-black text-base ${over ? "text-red-500" : "text-gray-900"}`}>
                    {fmt(s)}
                  </div>
                  <div className="text-xs text-gray-400">spent</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full bar-grow"
                  style={{ "--bar-width": `${pct}%`, width: `${pct}%`, background: barColor }}
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: barColor }}>
                  {pct.toFixed(0)}% used {over && "⚠️ Over budget!"}
                </span>
                {editing === b.cat ? (
                  <div className="flex gap-2 items-center">
                    <input
                      type="number" value={newVal}
                      onChange={(e) => setNewVal(e.target.value)}
                      className="w-24 border border-gray-200 rounded-lg px-2 py-1 text-xs outline-none focus:border-emerald-400"
                      placeholder="New budget"
                    />
                    <button onClick={() => saveEdit(b.cat)}
                      className="bg-emerald-600 text-white text-xs px-2 py-1 rounded-lg font-bold">
                      Save
                    </button>
                    <button onClick={() => setEditing(null)} className="text-gray-400 text-xs">✕</button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setEditing(b.cat); setNewVal(b.budget.toString()); }}
                    className="text-xs text-emerald-600 font-semibold hover:underline"
                  >
                    Edit
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Reports Page ───────────────────────────────────────────────
export function Reports() {
  const { transactions, totalIncome, totalExpense, balance, expenseByCategory } = useFinance();

  const months     = ["Jan","Feb","Mar","Apr","May","Jun"];
  const mockMonthly = [42000, 55000, totalExpense, 71000, 38000, 48000];
  const maxMonthly  = Math.max(...mockMonthly);

  return (
    <div className="p-6 space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: "Savings Rate",
            value: `${totalIncome ? Math.round((balance / totalIncome) * 100) : 0}%`,
            sub:   "of income saved",
            icon:  "💎",
            bg:    "linear-gradient(135deg,#10b981,#0d9488)",
          },
          {
            label: "Avg. Daily Spend",
            value: fmt(Math.round(totalExpense / 30)),
            sub:   "per day this month",
            icon:  "📅",
            bg:    "linear-gradient(135deg,#3b82f6,#4f46e5)",
          },
          {
            label: "Top Category",
            value: expenseByCategory[0]?.[0] || "—",
            sub:   expenseByCategory[0] ? fmt(expenseByCategory[0][1]) : "",
            icon:  "📌",
            bg:    "linear-gradient(135deg,#f97316,#dc2626)",
          },
        ].map((s, i) => (
          <div
            key={s.label}
            className="rounded-2xl p-5 text-white animate-fadeInUp"
            style={{ background: s.bg, animationDelay: `${i * 0.1}s` }}
          >
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-xs opacity-75 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-xl font-black">{s.value}</div>
            <div className="text-xs opacity-70 mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly Bar Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-fadeInUp delay-200">
        <h3 className="font-bold text-gray-900 mb-5 text-sm">Monthly Expenses (2025)</h3>
        <div className="flex items-end gap-3 h-40">
          {months.map((m, i) => (
            <div key={m} className="flex-1 flex flex-col items-center gap-2">
              <div className="text-xs font-bold text-gray-500"
                style={{ fontSize: 10 }}>
                {fmt(mockMonthly[i])}
              </div>
              <div
                className="w-full rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                style={{
                  height: `${(mockMonthly[i] / maxMonthly) * 100}%`,
                  minHeight: 8,
                  background: i === 2
                    ? "linear-gradient(to top,#10b981,#34d399)"
                    : "linear-gradient(to top,#6366f1,#818cf8)",
                }}
              />
              <div className="text-xs text-gray-400">{m}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Expenses */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-fadeInUp delay-300">
        <h3 className="font-bold text-gray-900 mb-4 text-sm">Top Expense Categories</h3>
        <MiniBarChart data={expenseByCategory} />
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeInUp delay-350">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
          <div className="text-2xl mb-2">✅</div>
          <h4 className="font-bold text-emerald-800 mb-2">Good Job!</h4>
          <p className="text-emerald-700 text-sm leading-relaxed">
            You saved {totalIncome ? Math.round((balance / totalIncome) * 100) : 0}% of your income this month.
            That's better than 78% of users your age!
          </p>
        </div>
        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
          <div className="text-2xl mb-2">⚠️</div>
          <h4 className="font-bold text-orange-800 mb-2">Watch Out</h4>
          <p className="text-orange-700 text-sm leading-relaxed">
            Your top spending category is{" "}
            <strong>{expenseByCategory[0]?.[0] || "unknown"}</strong>{" "}
            at {expenseByCategory[0] ? fmt(expenseByCategory[0][1]) : "₹0"} this month.
            Consider setting a budget limit.
          </p>
        </div>
      </div>
    </div>
  );
}
