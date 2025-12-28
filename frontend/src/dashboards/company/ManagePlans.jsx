import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaPlus, FaEdit, FaTrash, FaCheckCircle, FaTimesCircle, FaToggleOn, FaToggleOff, FaPhoneAlt, FaCommentDots, FaClock } from 'react-icons/fa';
import AddPlanModal from '../../components/AddPlanModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import toast from 'react-hot-toast';

export default function ManagePlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  
  // Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    isDanger: false
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/company/plans');
      setPlans(res.data);
    } catch (err) {
      console.error("Failed to fetch plans", err);
    } finally {
      setLoading(false);
    }
  };

  /* 
   * Enhanced Delete handler with Custom Modal
   */
  const handleDelete = (id) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Plan',
      message: 'Are you sure you want to delete this plan? This action cannot be undone.',
      isDanger: true,
      onConfirm: async () => {
        try {
          await axios.delete(`/company/plans/${id}`);
          toast.success("Plan deleted successfully");
          fetchPlans();
        } catch (err) {
          console.error(err);
          toast.error("Failed to delete plan");
        }
      }
    });
  };

  const handleToggle = async (plan) => {
    try {
      await axios.put(`/company/plans/${plan._id}/toggle`, 
        { enabled: !plan.isEnabled }
      );
      toast.success(`Plan ${!plan.isEnabled ? 'enabled' : 'disabled'} successfully`);
      fetchPlans();
    } catch (err) {
      console.error(err);
      toast.error("Failed to toggle plan status");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Manage Plans</h2>
          <p className="text-gray-500 text-sm mt-1">Create and manage your recharge plans</p>
        </div>
        <button 
          onClick={() => { setSelectedPlan(null); setShowModal(true); }}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
        >
          <FaPlus /> Add New Plan
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {plans.length === 0 ? (
             <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300">
               <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                 <FaPlus className="text-2xl" />
               </div>
               <h3 className="text-lg font-bold text-gray-800">No Plans Created Yet</h3>
               <p className="text-gray-500 mb-6">Start by adding your first recharge plan.</p>
               <button 
                  onClick={() => { setSelectedPlan(null); setShowModal(true); }}
                  className="text-blue-600 font-medium hover:underline"
               >
                  Create Plan Now
               </button>
             </div>
          ) : (
            plans.map(plan => (
              <div key={plan._id} className="group bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition-all duration-200 overflow-hidden relative">
                {/* Decorative Top Accent (thin) */}
                <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

                <div className="p-3 sm:p-4">
                  {/* Header Section */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                    <div>
                         <div className="bg-blue-50 text-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded inline-block uppercase tracking-wider mb-1">
                           {plan.dataBenefit.includes('GB') ? 'Data Pack' : 'Top Choice'}
                         </div>
                         <h3 className="font-semibold text-gray-800 text-base line-clamp-1" title={plan.name}>{plan.name}</h3>
                    </div>
                    {plan.isEnabled ? (
                        <FaCheckCircle className="text-green-500 text-base" title="Active Plan" />
                    ) : (
                        <FaTimesCircle className="text-gray-300 text-base" title="Disabled Plan" />
                    )}
                  </div>

                  {/* Price Section - Compact Statement */}
                  <div className="flex items-baseline mb-4">
                    <span className="text-lg font-bold text-gray-400 mr-1">₹</span>
                    <span className="text-3xl font-extrabold text-gray-900 tracking-tight">{plan.price}</span>
                  </div>

                  {/* Key Benefits - Compact Pills */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-white rounded-lg p-2 flex flex-col items-center justify-center text-center border border-gray-100">
                      <span className="text-gray-400 text-[10px] font-semibold uppercase mb-1">Validity</span>
                      <span className="text-gray-800 font-bold text-sm">{plan.validityDays} Days</span>
                    </div>
                    <div className="bg-white rounded-lg p-2 flex flex-col items-center justify-center text-center border border-gray-100">
                      <span className="text-gray-400 text-[10px] font-semibold uppercase mb-1">Data</span>
                      <span className="text-gray-800 font-bold text-sm">{plan.dataBenefit}</span>
                    </div>
                  </div>

                  {/* Secondary Benefits List (compact) */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <FaPhoneAlt size={12} />
                      </div>
                      <span className="text-sm font-medium">{plan.voiceBenefit}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <div className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
                        <FaCommentDots size={12} />
                      </div>
                      <span className="text-sm font-medium">{plan.smsBenefit}</span>
                    </div>
                  </div>

                  {/* Description if available */}
                  {plan.description && (
                     <p className="text-xs text-gray-400 italic mb-3 line-clamp-2">
                       "{plan.description}"
                     </p>
                  )}
                </div>

                {/* Manager Actions Footer - Compact */}
                 <div className="bg-white/60 px-3 sm:px-4 py-3 border-t border-gray-100 flex items-center justify-between gap-2">
                   <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleToggle(plan)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          plan.isEnabled 
                            ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                            : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                        }`}
                        title={plan.isEnabled ? "Disable Plan" : "Enable Plan"}
                      >
                        {plan.isEnabled ? <FaToggleOn size={16} /> : <FaToggleOff size={16} />}
                      </button>
                      <span className="text-xs font-medium text-gray-500">
                        {plan.isEnabled ? 'Active' : 'Disabled'}
                      </span>
                   </div>

                   <div className="flex gap-2 flex-wrap">
                      <button 
                        onClick={() => { setSelectedPlan(plan); setShowModal(true); }}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Details"
                      >
                         <FaEdit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(plan._id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Plan"
                      >
                         <FaTrash size={14} />
                      </button>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <AddPlanModal 
          plan={selectedPlan} 
          onClose={() => setShowModal(false)} 
          onSuccess={fetchPlans} 
        />
      )}

      <ConfirmationModal 
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        isDanger={confirmModal.isDanger}
      />
    </div>
  );
}
