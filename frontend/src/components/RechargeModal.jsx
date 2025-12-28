import React, { useState } from 'react';
import { FaMobileAlt, FaRupeeSign, FaTimes, FaCheckCircle, FaLock } from 'react-icons/fa';

export default function RechargeModal({ plan, onClose, onConfirm }) {
   const [mobileNumber, setMobileNumber] = useState('');

   const handleSubmit = (e) => {
      e.preventDefault();
      if (!mobileNumber || mobileNumber.length !== 10) {
         alert("Please enter a valid 10-digit mobile number");
         // Note: We'll rely on our form validation mostly, but this serves as a fallback 
         // or we can use toast in parent if we want consistent toasts.
         return;
      }
      onConfirm(mobileNumber);
   };

   if (!plan) return null;

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
         <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">

            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white relative">
               <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors">
                  <FaTimes size={20} />
               </button>
               <h3 className="text-xl font-bold flex items-center gap-2">
                  <FaLock className="opacity-80" size={16} /> Secure Recharge
               </h3>
               <div className="mt-4 flex justify-between items-end">
                  <div>
                     <p className="text-blue-100 text-sm font-medium uppercase tracking-wide">Paying amount</p>
                     <div className="text-4xl font-extrabold flex items-center">
                        <span className="text-2xl mr-1">₹</span>{plan.price}
                     </div>
                  </div>
                  <div className="text-right">
                     <div className="bg-white/20 px-3 py-1 rounded-lg text-xs font-bold backdrop-blur-md">
                        {plan.validityDays} Days Validity
                     </div>
                  </div>
               </div>
            </div>

            {/* Body */}
            <form onSubmit={handleSubmit} className="p-6">
               <div className="mb-6">
                  <label className="block text-gray-700 font-bold mb-2 ml-1">Mobile Number</label>
                  <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <FaMobileAlt size={20} />
                     </div>
                     <input
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => {
                           const val = e.target.value.replace(/\D/g, '');
                           if (val.length <= 10) setMobileNumber(val);
                        }}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xl font-bold tracking-widest text-gray-800 transition-all shadow-inner"
                        placeholder="Enter 10-digit number"
                        required
                        pattern="[6-9]{1}[0-9]{9}"      // start from 6 to 9 and then 9 digits
                     />
                     {mobileNumber.length === 10 && (
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-green-500 animate-pulse">
                           <FaCheckCircle size={20} />
                        </div>
                     )}
                  </div>
               </div>

               <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Plan Details</h4>
                  <div className="flex justify-between text-sm text-gray-700 font-medium mb-1">
                     <span>Data</span>
                     <span className="text-gray-900 font-bold">{plan.dataBenefit}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-700 font-medium mb-1">
                     <span>Voice</span>
                     <span className="text-gray-900 font-bold">{plan.voiceBenefit}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-700 font-medium">
                     <span>Operator</span>
                     <span className="text-gray-900 font-bold">{plan.company?.name || 'Recharge Partner'}</span>
                  </div>
               </div>

               <button
                  type="submit"
                  disabled={mobileNumber.length !== 10}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:translate-y-[-1px] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
               >
                  Proceed to Pay
               </button>

               <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
                     <FaCheckCircle className="text-green-500" /> 100% Safe & Secure Payment
                  </p>
               </div>
            </form>
         </div>
      </div>
   );
}
