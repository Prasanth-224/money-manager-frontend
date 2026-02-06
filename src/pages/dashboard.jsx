import { useEffect, useState } from "react";
import axios from "axios";
import AddTransactionModal from "../components/AddTransactionModal";
export default function Dashboard() {
 const [transactions, setTransactions] = useState([]);
 useEffect(() => {
   axios
     .get("http://localhost:8081/api/transactions")
     .then(res => setTransactions(res.data));
 }, []);
 return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">Money Manager</h1>
<AddTransactionModal />
     {transactions.map(t => (
<div key={t.id}>
         {t.description} - ₹{t.amount}
</div>
     ))}
</div>
 );
}