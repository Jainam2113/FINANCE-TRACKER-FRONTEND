import { useState } from "react";
import { FinanceProvider } from "./context/FinanceContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AddTransactionModal from "./components/AddTransactionModal";
import Toast from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import { Budget, Reports } from "./pages/BudgetReports";
import "./index.css";

function AppInner() {
  const [page, setPage] = useState("dashboard");
  const pages = {
    dashboard:    <Dashboard />,
    transactions: <Transactions />,
    budget:       <Budget />,
    reports:      <Reports />,
  };
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar page={page} setPage={setPage} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar page={page} />
        <main className="flex-1 overflow-y-auto">{pages[page]}</main>
      </div>
      <AddTransactionModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppInner />
    </FinanceProvider>
  );
}
