import api from "../api/api";
export const fetchTransactions = async () => {
 const res = await api.get("/transactions");
 return res.data;
};