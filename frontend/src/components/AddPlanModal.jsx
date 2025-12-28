import React, { useState, useEffect } from 'react';
import api from '../api/axiosInstance';

const AddPlanModal = ({ plan, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    validityDays: '28',
    dataBenefit: '1.5 GB/day',
    voiceBenefit: 'Unlimited',
    smsBenefit: '100/day',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  // Pre-fill form when editing
  useEffect(() => {
    if (plan) {
      setFormData({
        name: plan.name || '',
        price: plan.price || '',
        validityDays: plan.validityDays || '28',
        dataBenefit: plan.dataBenefit || '1.5 GB/day',
        voiceBenefit: plan.voiceBenefit || 'Unlimited',
        smsBenefit: plan.smsBenefit || '100/day',
        description: plan.description || ''
      });
    }
  }, [plan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (plan) {
        // Update existing plan
        await api.put(`/company/plans/${plan._id}`, formData);
      } else {
        // Create new plan
        await api.post('/company/plans', formData);
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert(plan ? 'Failed to update plan' : 'Failed to create plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">{plan ? 'Edit Plan' : 'Add New Plan'}</h2>
          <p className="text-sm text-gray-500 mt-1">{plan ? 'Update your recharge plan details' : 'Create a new recharge plan for your customers'}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Plan Name</label>
            <input 
              required
              type="text"
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Super Saver 299"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input 
                required
                type="number"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="299"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Validity (Days)</label>
              <input 
                required
                type="number"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="28"
                value={formData.validityDays}
                onChange={e => setFormData({...formData, validityDays: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
              <input 
                type="text"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="1.5GB/Day"
                value={formData.dataBenefit}
                onChange={e => setFormData({...formData, dataBenefit: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Voice</label>
              <input 
                type="text"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Unlimited"
                value={formData.voiceBenefit}
                onChange={e => setFormData({...formData, voiceBenefit: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SMS</label>
              <input 
                type="text"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="100/Day"
                value={formData.smsBenefit}
                onChange={e => setFormData({...formData, smsBenefit: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              rows="3"
              placeholder="Additional details..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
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
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
            >
              {loading ? (plan ? 'Updating...' : 'Creating...') : (plan ? 'Update Plan' : 'Create Plan')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlanModal;
