import React, { useState } from 'react';

const PlanDetailsModal = ({ plan, onClose, onToggle, onDelete }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!plan) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-teal-500 to-emerald-500 p-6 text-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Plan Details</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <span className="text-2xl">✕</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="text-center mb-6">
             <div className="inline-block p-4 rounded-full bg-teal-50 text-teal-600 mb-3">
                <span className="text-4xl">📱</span>
             </div>
             <h3 className="text-3xl font-bold text-gray-800">₹{plan.price}</h3>
             <p className="text-gray-500">{plan.name}</p>
          </div>

          <div className="space-y-3">
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Validity</span>
                <span className="font-semibold">{plan.validityDays} Days</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Data</span>
                <span className="font-semibold">{plan.dataBenefit}</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Voice</span>
                <span className="font-semibold">{plan.voiceBenefit}</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">SMS</span>
                <span className="font-semibold">{plan.smsBenefit}</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Company</span>
                <span className="font-semibold">{plan.company?.name || 'N/A'}</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Status</span>
                <span className={`font-semibold ${plan.isEnabled ? 'text-green-600' : 'text-red-500'}`}>
                   {plan.isEnabled ? 'Active' : 'Disabled'}
                </span>
             </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t">
             <button
                onClick={() => onToggle(plan._id, !plan.isEnabled)}
                className={`w-full py-3 rounded-xl font-medium transition-colors text-white ${
                   plan.isEnabled ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-600 hover:bg-green-700'
                }`}
             >
                {plan.isEnabled ? 'Disable Plan' : 'Enable Plan'}
             </button>

             {!showDeleteConfirm ? (
               <button
                 onClick={() => setShowDeleteConfirm(true)}
                 className="w-full py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-medium transition-colors"
               >
                 Delete Plan
               </button>
             ) : (
               <div className="flex items-center gap-2 p-2 bg-red-50 rounded-xl">
                 <span className="flex-1 text-center text-red-800 font-medium">Are you sure?</span>
                 <button
                   onClick={() => {
                     onDelete(plan._id);
                     setShowDeleteConfirm(false);
                   }}
                   className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                 >
                   Yes
                 </button>
                 <button
                   onClick={() => setShowDeleteConfirm(false)}
                   className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm"
                 >
                   No
                 </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanDetailsModal;
