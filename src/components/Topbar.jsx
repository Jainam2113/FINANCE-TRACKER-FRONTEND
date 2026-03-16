import { useFinance } from "../context/FinanceContext";

const PAGE_LABELS = {
  dashboard:    "Dashboard 📊",
  transactions: "All Transactions 📋",
  budget:       "Budget Planner 🎯",
  reports:      "Reports & Analytics 📈",
};

export default function Topbar({ page }) {
  const { setModalOpen } = useFinance();

  return (
    <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        <h1
          className="text-xl font-black text-gray-900"
          style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}
        >
          {PAGE_LABELS[page]}
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">March 2025 · Himatnagar, Gujarat</p>
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-emerald-200 hover:-translate-y-0.5"
      >
        + Add Transaction
      </button>
    </div>
  );
}
