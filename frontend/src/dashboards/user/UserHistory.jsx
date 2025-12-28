import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaHistory, FaCheckCircle, FaTimesCircle, FaMobileAlt } from 'react-icons/fa';

export default function UserHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/user/history');
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading History...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-50">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
           <FaHistory className="text-blue-500" /> Recent Transactions
        </h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
           <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
              <tr>
                 <th className="p-5">Plan Details</th>
                 <th className="p-5">Mobile</th>
                 <th className="p-5">Date</th>
                 <th className="p-5">Amount</th>
                 <th className="p-5 text-right">Status</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-gray-50">
              {orders.length === 0 ? (
                 <tr>
                    <td colSpan="5" className="p-10 text-center text-gray-400">
                       No transactions found.
                    </td>
                 </tr>
              ) : (
                 orders.map(order => (
                    <tr key={order._id} className="hover:bg-blue-50/30 transition-colors">
                       <td className="p-5">
                          <div className="font-bold text-gray-800">{order.plan?.name || 'Unknown Plan'}</div>
                          <div className="text-xs text-gray-500">{order.plan?.company?.name || 'Operator'}</div>
                       </td>
                       <td className="p-5">
                          <div className="flex items-center gap-2 text-gray-700">
                             <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                <FaMobileAlt size={12} />
                             </div>
                             <span className="font-mono text-sm">{order.details?.mobileNumber || 'N/A'}</span>
                          </div>
                       </td>
                       <td className="p-5 text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString()}
                          <div className="text-xs opacity-70">{new Date(order.createdAt).toLocaleTimeString()}</div>
                       </td>
                       <td className="p-5 font-bold text-gray-800">
                          ₹{order.amount}
                       </td>
                       <td className="p-5 text-right">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                             order.status === 'completed' || order.status === 'success'
                                ? 'bg-green-100 text-green-600'
                                : 'bg-red-100 text-red-600'
                          }`}>
                             {order.status === 'completed' || order.status === 'success' ? <FaCheckCircle/> : <FaTimesCircle/>}
                             {order.status ? order.status.toUpperCase() : 'UNKNOWN'}
                          </span>
                       </td>
                    </tr>
                 ))
              )}
           </tbody>
        </table>
      </div>
    </div>
  );
}
