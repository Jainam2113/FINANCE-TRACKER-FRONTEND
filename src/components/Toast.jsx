import { useFinance } from "../context/FinanceContext";

export default function Toast() {
  const { toast } = useFinance();
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 left-6 z-[100] animate-toastIn bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-2xl text-sm font-semibold max-w-xs border-l-4"
      style={{ borderColor: toast.type === "info" ? "#60a5fa" : "#34d399" }}
    >
      {toast.msg}
    </div>
  );
}
