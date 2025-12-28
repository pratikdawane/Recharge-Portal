import React, { useState, useEffect } from 'react';
import api from '../api/axiosInstance';

const AddOfferModal = ({ offer, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    discountPercent: '',
    commissionPercent: '',
    validityDays: '30',
    offerCode: '',
    discountAmount: '',
    rechargeAmount: '',
    benefits: '',
    planType: 'Others'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (offer) {
        setFormData({
            title: offer.title || '',
            discountPercent: offer.discountPercent || '',
            commissionPercent: offer.commissionPercent || '',
            validityDays: '30',
            offerCode: offer.offerCode || '',
            discountAmount: offer.discountAmount || '',
            rechargeAmount: offer.rechargeAmount || '',
            benefits: offer.benefits || '',
            planType: offer.planType || 'Others'
        });
    }
  }, [offer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (offer) {
          await api.put(`/company/offers/${offer._id}`, formData);
      } else {
          await api.post('/company/offers', formData);
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert(`Failed to ${offer ? 'update' : 'create'} offer`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold">{offer ? 'Edit Offer' : 'Create New Offer'}</h2>
          <p className="text-sm text-gray-500">Set offer details for users</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Offer Title</label>
              <input 
                required
                type="text"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="e.g. Monsoon Dhamaka"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Promo Code</label>
              <input 
                type="text"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none uppercase"
                placeholder="PROMO20"
                value={formData.offerCode}
                onChange={e => setFormData({...formData, offerCode: e.target.value.toUpperCase()})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Plan Type</label>
              <select 
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                value={formData.planType}
                onChange={e => setFormData({...formData, planType: e.target.value})}
              >
                {['Data', 'Voice', 'Unlimited', 'Talktime', 'SMS', 'Isd', 'International Roaming', 'In Flight', 'Others'].map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
              <input 
                type="number"
                min="0"
                max="100"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="5"
                value={formData.discountPercent}
                onChange={e => setFormData({...formData, discountPercent: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flat Discount (₹)</label>
              <input 
                type="number"
                min="0"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="50"
                value={formData.discountAmount}
                onChange={e => setFormData({...formData, discountAmount: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Recharge Amt (₹)</label>
               <input 
                 type="number"
                 className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                 placeholder="Specific amt?"
                 value={formData.rechargeAmount}
                 onChange={e => setFormData({...formData, rechargeAmount: e.target.value})}
               />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Commission (%)</label>
               <input 
                 type="number"
                 min="0"
                 max="100"
                 className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                 placeholder="Site Commission"
                 value={formData.commissionPercent}
                 onChange={e => setFormData({...formData, commissionPercent: e.target.value})}
               />
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Benefits Description</label>
             <textarea 
               rows="2"
               className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
               placeholder="e.g. Free Amazon Prime for 1 month..."
               value={formData.benefits}
               onChange={e => setFormData({...formData, benefits: e.target.value})}
             />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Validity (Days from now)</label>
             <input 
               required
               type="number"
               className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
               value={formData.validityDays}
               onChange={e => setFormData({...formData, validityDays: e.target.value})}
             />
             {offer && <p className="text-xs text-orange-500 mt-1">This will update the expiry date relative to today.</p>}
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : (offer ? 'Update Offer' : 'Create Offer')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOfferModal;
