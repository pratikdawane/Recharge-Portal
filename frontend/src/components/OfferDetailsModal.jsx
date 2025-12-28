import React, { useState } from 'react';

const OfferDetailsModal = ({ offer, onClose, onDelete, onEdit }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!offer) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-indigo-500 p-6 text-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Offer Details</h2>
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
             <div className="inline-block p-4 rounded-full bg-purple-50 text-purple-600 mb-3">
                <span className="text-4xl">🎁</span>
             </div>
             <h3 className="text-2xl font-bold text-gray-800">{offer.title}</h3>
             
             {offer.offerCode && (
                 <div className="mt-2">
                     <span className="bg-gray-100 text-gray-800 font-mono font-bold px-3 py-1 rounded border border-dashed border-gray-400 select-all">
                        {offer.offerCode}
                     </span>
                 </div>
             )}

             <div className="text-gray-500 flex flex-wrap items-center justify-center gap-2 mt-3">
                {offer.discountPercent > 0 && (
                    <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">
                        {offer.discountPercent}% OFF
                    </span>
                )}
                {offer.discountAmount > 0 && (
                    <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
                        ₹{offer.discountAmount} FLAT OFF
                    </span>
                )}
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                    Type: {offer.planType || 'General'}
                </span>
             </div>
          </div>

          <div className="space-y-3">
             {offer.benefits && (
                 <div className="p-3 bg-yellow-50 rounded-lg text-sm text-yellow-800 border border-yellow-200">
                    <strong>Benefits:</strong> {offer.benefits}
                 </div>
             )}
             
             {offer.rechargeAmount && (
                 <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-500">Applicable On</span>
                    <span className="font-semibold">₹{offer.rechargeAmount} Recharge</span>
                 </div>
             )}

             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Commission</span>
                <span className="font-semibold">{offer.commissionPercent}%</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Valid Till</span>
                <span className="font-semibold">{new Date(offer.validTill).toLocaleDateString()}</span>
             </div>
             <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500">Status</span>
                <span className={`font-semibold ${offer.isActive ? 'text-green-600' : 'text-red-500'}`}>
                   {offer.isActive ? 'Active' : 'Inactive'}
                </span>
             </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 pt-4 border-t">
             <button
                onClick={() => onEdit(offer)}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors"
             >
                Edit Offer
             </button>

             {!showDeleteConfirm ? (
               <button
                 onClick={() => setShowDeleteConfirm(true)}
                 className="w-full py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-medium transition-colors"
               >
                 Delete Offer
               </button>
             ) : (
               <div className="flex items-center gap-2 p-2 bg-red-50 rounded-xl">
                 <span className="flex-1 text-center text-red-800 font-medium">Are you sure?</span>
                 <button
                   onClick={() => {
                     onDelete(offer._id);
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

export default OfferDetailsModal;
