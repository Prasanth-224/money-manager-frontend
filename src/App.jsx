import React, { useEffect, useState } from "react";
import { fetchTransactions } from "./services/transactionService";
import AddTransactionModal from "./components/AddTransactionModal";
import Dashboard from "./pages/Dashboard";

function App() {
  
 const [transactions, setTransactions] = useState([]);
 const [loading, setLoading] = useState(true);
 const [open, setOpen] = useState(false);
 useEffect(() => {
   fetchTransactions()
     .then((data) => {
       setTransactions(data);
       setLoading(false);
     })
     .catch((err) => {
       console.error("Error fetching transactions", err);
       setLoading(false);
     });
 }, []);
 return (
<div className="p-6">
<h1 className="text-2xl font-bold mb-4">
       Money Manager Dashboard 💰
</h1>
<button
 className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
 onClick={() => setOpen(true)}
>
 + Add Transaction
</button>
     {loading && <p>Loading transactions...</p>}
     {!loading && transactions.length === 0 && (
<p>No transactions found.</p>
     )}
     {!loading && transactions.length > 0 && (
<table className="border w-full">
<thead>
<tr className="bg-gray-200">
<th className="border p-2">Type</th>
<th className="border p-2">Category</th>
<th className="border p-2">Amount</th>
<th className="border p-2">Date</th>
</tr>
</thead>
<tbody>
           {transactions.map((tx) => (
<tr key={tx.id}>
<td className="border p-2">{tx.type}</td>
<td className="border p-2">{tx.category}</td>
<td className="border p-2">{tx.amount}</td>
<td className="border p-2">{tx.date}</td>
</tr>
           ))}
</tbody>
</table>
     )}
<AddTransactionModal
 open={open}
 onClose={() => setOpen(false)}
 onSuccess={fetchTransactions}
/>
<select onChange={e => setCategory(e.target.value)}>
<option value="">All Categories</option>
<option value="Food">Food</option>
<option value="Fuel">Fuel</option>
</select>
<select onChange={e => setDivision(e.target.value)}>
<option value="">All Divisions</option>
<option value="PERSONAL">Personal</option>
<option value="OFFICE">Office</option>
</select>
<input type="date" onChange={e => setFromDate(e.target.value)} />
<input type="date" onChange={e => setToDate(e.target.value)} /> 
</div>

 );
}
export default App;
