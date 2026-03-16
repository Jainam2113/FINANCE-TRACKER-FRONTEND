import { useFinance } from "../context/FinanceContext";
import { StatCard, DonutChart, MiniBarChart, fmt, fmtDate } from "../components/SharedUI";

export default function Dashboard() {
  const { transactions, totalIncome, totalExpense, balance, expenseByCategory } = useFinance();
  const recentTxns = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const savingsRate = totalIncome ? Math.round((balance / totalIncome) * 100) : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Balance" amount={balance} sub="After all transactions" icon="💰"
          gradient="linear-gradient(135deg,#059669,#10b981)" delay={0}
        />
        <StatCard
          label="Total Income" amount={totalIncome} sub="This month" icon="📈"
          gradient="linear-gradient(135deg,#0284c7,#38bdf8)" delay={0.1}
        />
        <StatCard
          label="Total Expenses" amount={totalExpense} sub="This month" icon="📉"
          gradient="linear-gradient(135deg,#dc2626,#f87171)" delay={0.2}
        />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Donut Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 card-hover animate-fadeInUp delay-250">
          <h3 className="font-bold text-gray-900 text-sm mb-4">Income vs Expense</h3>
          <DonutChart income={totalIncome} expense={totalExpense} />
          <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3">
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Savings Rate</div>
              <div className="text-xl font-black text-emerald-600">{savingsRate}%</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Net Savings</div>
              <div className="text-xl font-black text-gray-900">{fmt(balance)}</div>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 card-hover animate-fadeInUp delay-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-sm">Expense by Category</h3>
            <span className="text-xs text-gray-400">{expenseByCategory.length} categories</span>
          </div>
          <MiniBarChart data={expenseByCategory} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 card-hover animate-fadeInUp delay-350">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-sm">Recent Transactions</h3>
          <span className="text-xs text-emerald-600 cursor-pointer font-semibold">View All →</span>
        </div>
        <div className="space-y-3">
          {recentTxns.map((t) => (
            <div key={t.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                t.type === "income" ? "bg-emerald-50" : "bg-red-50"
              }`}>
                {t.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm truncate">{t.desc}</div>
                <div className="text-xs text-gray-400">{t.category} · {fmtDate(t.date)}</div>
              </div>
              <div className={`font-black text-base ${t.type === "income" ? "text-emerald-600" : "text-red-500"}`}>
                {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:"Transactions",   value: transactions.length,                          icon:"🧾" },
          { label:"Income Sources", value: transactions.filter(t=>t.type==="income").length, icon:"💚" },
          { label:"Expense Items",  value: transactions.filter(t=>t.type==="expense").length,icon:"🔴" },
          { label:"Categories",     value: expenseByCategory.length,                     icon:"🏷️" },
        ].map((s, i) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl border border-gray-100 p-4 text-center card-hover animate-fadeInUp"
            style={{ animationDelay: `${0.4 + i * 0.05}s` }}
          >
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-2xl font-black text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
