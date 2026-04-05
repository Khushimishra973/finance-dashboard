import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./TransactionsTable.css";

const TransactionsTable = () => {
  const { transactions, filter } = useContext(AppContext);

  const filtered = filter === "all"
    ? transactions
    : transactions.filter(t => t.type === filter);

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
  <h2 className="font-bold mb-4 text-lg">Transactions</h2>

  <table className="w-full">
    <thead className="bg-gray-200">
      <tr>
        <th className="p-3 text-left">Date</th>
        <th className="p-3 text-left">Amount</th>
        <th className="p-3 text-left">Category</th>
        <th className="p-3 text-left">Type</th>
      </tr>
    </thead>

    <tbody>
      {filtered.map((t) => (
        <tr key={t.id} className="border-t hover:bg-gray-50">
          <td className="p-3">{t.date}</td>
          <td className="p-3 font-semibold">₹{t.amount}</td>
          <td className="p-3">{t.category}</td>
          <td className={`p-3 ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
            {t.type}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
  );
};

export default TransactionsTable;