import { createContext, useContext, useState, useCallback, useMemo } from "react";

// ── Seed Data ─────────────────────────────────────────────────
export const SEED_TRANSACTIONS = [
  { id:1,  type:"income",  category:"Salary",       desc:"Monthly Salary — Razorpay",      amount:85000, date:"2025-03-01", icon:"💼" },
  { id:2,  type:"income",  category:"Freelance",    desc:"React Project — Client A",       amount:25000, date:"2025-03-05", icon:"💻" },
  { id:3,  type:"expense", category:"Rent",         desc:"Apartment Rent — March",         amount:18000, date:"2025-03-01", icon:"🏠" },
  { id:4,  type:"expense", category:"Groceries",    desc:"BigBasket Monthly Order",        amount:4200,  date:"2025-03-03", icon:"🛒" },
  { id:5,  type:"expense", category:"Food",         desc:"Swiggy + Zomato",                amount:3100,  date:"2025-03-06", icon:"🍔" },
  { id:6,  type:"expense", category:"Transport",    desc:"Uber + Metro",                   amount:1800,  date:"2025-03-07", icon:"🚗" },
  { id:7,  type:"income",  category:"Investment",   desc:"Dividend from Mutual Funds",     amount:2400,  date:"2025-03-08", icon:"📈" },
  { id:8,  type:"expense", category:"Utilities",    desc:"Electricity + Internet",         amount:2800,  date:"2025-03-10", icon:"⚡" },
  { id:9,  type:"expense", category:"Entertainment",desc:"Netflix + Spotify + Prime",      amount:1500,  date:"2025-03-11", icon:"🎬" },
  { id:10, type:"expense", category:"Health",       desc:"Gym Membership",                 amount:2000,  date:"2025-03-12", icon:"🏋️" },
  { id:11, type:"expense", category:"Shopping",     desc:"Amazon — Gadgets",               amount:6500,  date:"2025-03-14", icon:"🛍️" },
  { id:12, type:"income",  category:"Bonus",        desc:"Performance Bonus Q1",           amount:15000, date:"2025-03-15", icon:"🎉" },
];

export const INCOME_CATEGORIES = [
  { value:"Salary",     icon:"💼" },
  { value:"Freelance",  icon:"💻" },
  { value:"Investment", icon:"📈" },
  { value:"Bonus",      icon:"🎉" },
  { value:"Other",      icon:"💰" },
];

export const EXPENSE_CATEGORIES = [
  { value:"Rent",          icon:"🏠" },
  { value:"Groceries",     icon:"🛒" },
  { value:"Food",          icon:"🍔" },
  { value:"Transport",     icon:"🚗" },
  { value:"Utilities",     icon:"⚡" },
  { value:"Entertainment", icon:"🎬" },
  { value:"Health",        icon:"🏋️" },
  { value:"Shopping",      icon:"🛍️" },
  { value:"Education",     icon:"📚" },
  { value:"Other",         icon:"💸" },
];

// ── Context ───────────────────────────────────────────────────
const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(SEED_TRANSACTIONS);
  const [modalOpen, setModalOpen]       = useState(false);
  const [toast, setToast]               = useState(null);

  // Toast helper
  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // CRUD
  const addTransaction = useCallback((txn) => {
    setTransactions((prev) => [
      ...prev,
      { ...txn, id: Date.now() },
    ]);
    showToast(txn.type === "income" ? "Income added! 💰" : "Expense recorded! 📝");
  }, [showToast]);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast("Transaction deleted", "info");
  }, [showToast]);

  // Derived values
  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalExpense = useMemo(
    () => transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const balance = useMemo(() => totalIncome - totalExpense, [totalIncome, totalExpense]);

  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [transactions]);

  return (
    <FinanceContext.Provider
      value={{
        transactions, modalOpen, setModalOpen, toast,
        addTransaction, deleteTransaction,
        totalIncome, totalExpense, balance, expenseByCategory,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

// ── Custom Hook ───────────────────────────────────────────────
export function useFinance() {
  return useContext(FinanceContext);
}
