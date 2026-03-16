# 💰 WalletWise — Personal Finance Tracker

> Built with React 18 + Vite + Tailwind CSS + Context API

## 🚀 Run on Localhost

```bash
cd walletwise
npm install
npm run dev
```
Opens at → http://localhost:5173

## 📦 Commands

```bash
npm run dev      # Development server (Vite — super fast!)
npm run build    # Production build
npm run preview  # Preview production build
```

## 🗂️ Folder Structure

```
walletwise/
├── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── SharedUI.jsx        (StatCard, DonutChart, MiniBarChart)
│   │   ├── AddTransactionModal.jsx
│   │   └── Toast.jsx
│   ├── context/FinanceContext.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   └── BudgetReports.jsx
│   ├── App.jsx
│   └── index.css
├── tailwind.config.js
└── package.json
```

## 🧠 React Concepts Used
- useState, useMemo, useCallback
- useContext + createContext (FinanceContext)
- Controlled form inputs
- Multi-page SPA with state-based routing
- SVG charts (Donut Chart)
- Dynamic CSS animations
