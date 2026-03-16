export default function Sidebar({ page, setPage }) {
  const navItems = [
    { key: "dashboard",    label: "Dashboard",    emoji: "📊" },
    { key: "transactions", label: "Transactions", emoji: "📋" },
    { key: "budget",       label: "Budget",       emoji: "🎯" },
    { key: "reports",      label: "Reports",      emoji: "📈" },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-gray-100 min-h-screen sticky top-0 p-5 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl text-white"
          style={{ background: "linear-gradient(135deg,#10b981,#059669)" }}
        >
          💰
        </div>
        <div>
          <div className="font-black text-lg text-gray-900" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
            WalletWise
          </div>
          <div className="text-xs text-gray-400">Finance Tracker</div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setPage(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              page === item.key
                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
            }`}
          >
            <span className="text-lg">{item.emoji}</span>
            {item.label}
            {page === item.key && (
              <span className="ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            )}
          </button>
        ))}
      </nav>

      {/* User Card */}
      <div className="mt-auto border-t pt-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm">
            A
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-800">Arjun Shah</div>
            <div className="text-xs text-gray-400">Pro Account</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
