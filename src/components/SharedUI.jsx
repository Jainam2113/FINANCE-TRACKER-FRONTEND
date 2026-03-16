// ── Format helpers ─────────────────────────────────────────────
export const fmt     = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });

// ── Stat Card ──────────────────────────────────────────────────
export function StatCard({ label, amount, sub, icon, gradient, delay = 0 }) {
  return (
    <div
      className="rounded-2xl p-5 text-white relative overflow-hidden animate-fadeInUp"
      style={{ background: gradient, animationDelay: `${delay}s` }}
    >
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-4 translate-x-4"
        style={{ background: "white" }} />
      <div className="text-3xl mb-3">{icon}</div>
      <div className="text-xs font-semibold opacity-75 uppercase tracking-wider mb-1">{label}</div>
      <div className="text-2xl font-black animate-countUp">{fmt(amount)}</div>
      <div className="text-xs opacity-70 mt-1">{sub}</div>
    </div>
  );
}

// ── Donut Chart (SVG) ──────────────────────────────────────────
export function DonutChart({ income, expense }) {
  const total  = income + expense || 1;
  const r      = 54;
  const cx     = 70;
  const cy     = 70;
  const circ   = 2 * Math.PI * r;
  const expDash = (expense / total) * circ;
  const incDash = (income  / total) * circ;
  const savedPct = Math.round((income / (income + expense || 1)) * 100);

  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="140" viewBox="0 0 140 140">
        {/* Track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth="18" />
        {/* Expense arc */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ef4444" strokeWidth="18"
          strokeDasharray={`${expDash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`} />
        {/* Income arc */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#10b981" strokeWidth="18"
          strokeDasharray={`${incDash} ${circ}`}
          strokeDashoffset={-expDash}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`} />
        {/* Centre text */}
        <text x={cx} y={cy - 6} textAnchor="middle"
          style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontSize:14, fontWeight:800, fill:"#111827" }}>
          {savedPct}%
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle"
          style={{ fontSize:9, fill:"#6b7280" }}>
          Saved
        </text>
      </svg>

      {/* Legend */}
      <div className="flex gap-5 mt-2">
        {[["bg-emerald-500","Income"],["bg-red-500","Expense"]].map(([bg,label]) => (
          <div key={label} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className={`w-3 h-3 rounded-full inline-block ${bg}`} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Mini Bar Chart ─────────────────────────────────────────────
const BAR_COLORS = ["#10b981","#3b82f6","#f59e0b","#ef4444","#8b5cf6","#ec4899"];

export function MiniBarChart({ data }) {
  const max = Math.max(...data.map(([, v]) => v), 1);

  return (
    <div className="space-y-3">
      {data.slice(0, 6).map(([cat, amt], i) => (
        <div key={cat}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-gray-700 truncate max-w-[140px]">{cat}</span>
            <span className="font-bold text-gray-900">{fmt(amt)}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bar-grow"
              style={{
                "--bar-width": `${(amt / max) * 100}%`,
                width: `${(amt / max) * 100}%`,
                background: BAR_COLORS[i % BAR_COLORS.length],
                animationDelay: `${i * 0.1}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
