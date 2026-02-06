import React, { useState } from "react";
import api from "../api/api";
export default function AddTransactionModal({ open, onClose, onSuccess }) {
 const [type, setType] = useState("INCOME");
 const [form, setForm] = useState({
   amount: "",
   category: "",
   division: "PERSONAL",
   description: "",
 });
 if (!open) return null;
 const submit = async () => {
   await api.post("/transactions", {
     type,
     ...form,
     amount: Number(form.amount),
   });
   onSuccess();
   onClose();
 };
 return (
<div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
<div className="bg-white p-6 rounded w-96">
<h2 className="text-xl font-bold mb-3">Add Transaction</h2>
<div className="flex gap-2 mb-3">
<button
           className={`flex-1 ${type === "INCOME" ? "bg-green-500 text-white" : "border"}`}
           onClick={() => setType("INCOME")}
>
           Income
</button>
<button
           className={`flex-1 ${type === "EXPENSE" ? "bg-red-500 text-white" : "border"}`}
           onClick={() => setType("EXPENSE")}
>
           Expense
</button>
</div>
<input
         placeholder="Amount"
         className="border p-2 w-full mb-2"
         value={form.amount}
         onChange={(e) => setForm({ ...form, amount: e.target.value })}
       />
<input
         placeholder="Category"
         className="border p-2 w-full mb-2"
         value={form.category}
         onChange={(e) => setForm({ ...form, category: e.target.value })}
       />
<select
         className="border p-2 w-full mb-2"
         value={form.division}
         onChange={(e) => setForm({ ...form, division: e.target.value })}
>
<option>PERSONAL</option>
<option>OFFICE</option>
</select>
<textarea
         placeholder="Description"
         className="border p-2 w-full mb-3"
         value={form.description}
         onChange={(e) => setForm({ ...form, description: e.target.value })}
       />
<div className="flex justify-end gap-2">
<button onClick={onClose}>Cancel</button>
<button className="bg-blue-600 text-white px-4 py-1" onClick={submit}>
           Save
</button>
</div>
</div>
</div>
 );
}