import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaUserCircle, FaEnvelope, FaHistory, FaRupeeSign } from 'react-icons/fa';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/company/users');
      setCustomers(res.data);
    } catch (err) {
      console.error("Failed to fetch customers", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">My Customers</h2>
        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-500 shadow-sm">
           Total Unique Customers: <span className="font-bold text-gray-800">{customers.length}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[720px] sm:min-w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 font-semibold text-gray-600">Customer</th>
                <th className="p-4 font-semibold text-gray-600">Total Spent</th>
                <th className="p-4 font-semibold text-gray-600">Total Orders</th>
                <th className="p-4 font-semibold text-gray-600">Last Recharge</th>
                <th className="p-4 font-semibold text-gray-600">Plan Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.length === 0 && !loading ? (
                 <tr>
                   <td colSpan="5" className="p-8 text-center text-gray-500">
                     No customers found yet.
                   </td>
                 </tr>
              ) : (
                customers.map(customer => (
                  <tr key={customer._id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                           <FaUserCircle className="text-2xl sm:text-3xl" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{customer.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1">
                             <FaEnvelope className="text-[10px]"/> {customer.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-gray-800">
                      ₹{customer.totalSpent?.toLocaleString()}
                    </td>
                    <td className="p-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <FaHistory className="text-gray-400" />
                        {customer.totalOrders}
                      </div>
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                      {new Date(customer.lastOrderDate).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        customer.hasActivePlan 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {customer.hasActivePlan ? 'Active Plan' : 'Expired'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
