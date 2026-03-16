import { useState } from "react";
import { useFinance, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../context/FinanceContext";

export default function AddTransactionModal() {
  const { modalOpen, setModalOpen, addTransaction } = useFinance();

  const [type, setType] = useState("expense");
  const [form, setForm] = useState({
    category: "",
    desc:     "",
    amount:   "",
    date:     new Date().toISOString().split("T")[0],
  });

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeSwitch = (t) => {
    setType(t);
    setForm((f) => ({ ...f, category: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.category || !form.desc || !form.amount || !form.date) return;
    const icon = categories.find((c) => c.value === form.category)?.icon || "💸";
    addTransaction({ ...form, type, amount: parseInt(form.amount), icon });
    setForm({ category:"", desc:"", amount:"", date: new Date().toISOString().split("T")[0] });
    setModalOpen(false);
  };

  if (!modalOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={() => setModalOpen(false)}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-fadeInUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="p-6 pb-4 text-white"
          style={{ background: "linear-gradient(135deg,#064e3b,#10b981)" }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">Add Transaction</h2>
            <button
              onClick={() => setModalOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold hover:bg-white/30 transition-colors"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              ✕
            </button>
          </div>

          {/* Type Toggle */}
          <div className="flex gap-2 mt-4">
            {["income", "expense"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleTypeSwitch(t)}
                className={`flex-1 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                  type === t
                    ? "bg-white text-emerald-700 shadow-md"
                    : "text-white hover:bg-white/20"
                }`}
                style={type !== t ? { background: "rgba(255,255,255,0.1)" } : {}}
              >
                {t === "income" ? "💚 Income" : "🔴 Expense"}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Category Grid */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, category: cat.value }))}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl text-xs font-semibold border-2 transition-all ${
                    form.category === cat.value
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 text-gray-600 hover:border-emerald-300"
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  {cat.value}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Description
            </label>
            <input
              type="text"
              value={form.desc}
              onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
              placeholder="e.g. Monthly Salary, Swiggy Order"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400 transition-colors"
              required
            />
          </div>

          {/* Amount + Date Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                placeholder="0"
                min="1"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400 transition-colors"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full font-bold py-4 rounded-2xl text-white text-sm transition-all hover:shadow-xl hover:-translate-y-0.5 mt-2"
            style={{ background: "linear-gradient(135deg,#059669,#10b981)" }}
          >
            Add {type === "income" ? "Income 💚" : "Expense 🔴"}
          </button>
        </form>
      </div>
    </div>
  );
}
