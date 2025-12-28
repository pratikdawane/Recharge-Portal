import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaWifi, FaPhoneAlt, FaCommentDots, FaClock, FaBolt, FaTimes } from 'react-icons/fa';
import RechargeModal from '../../components/RechargeModal';
import StripeContainer from '../../components/StripeContainer';
import toast from 'react-hot-toast';

export default function UserPlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/user/all-plans');
      setPlans(res.data);
    } catch (err) {
      console.error("Failed to fetch plans", err);
    } finally {
      setLoading(false);
    }
  };

  // State for Payment Modal
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentDetails, setPaymentDetails] = useState(null); // Stores { plan, mobileNumber }

  // ... (fetchPlans remains same)

  const handleRechargeClick = (plan) => {
    setSelectedPlan(plan);
  };

  const handleRechargeConfirm = async (mobileNumber) => {
    try {
      setProcessing(true);

      // 1. Create Payment Intent
      const res = await axios.post('/stripe/create-payment-intent', {
        planId: selectedPlan._id
      });

      setClientSecret(res.data.clientSecret);
      setPaymentDetails({ plan: selectedPlan, mobileNumber });

      // Close Recharge Modal and Open Payment Modal
      setSelectedPlan(null);
      setShowPaymentModal(true);

    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to initiate payment");
    } finally {
      setProcessing(false);
    }
  };

  const handlePaymentSuccess = async (paymentIntent) => {
    try {
      setProcessing(true);
      // 2. Create Order on Backend (Verify Payment)
      await axios.post('/user/recharge', {
        planId: paymentDetails.plan._id,
        mobileNumber: paymentDetails.mobileNumber,
        paymentIntentId: paymentIntent.id
      });

      toast.success(`Recharge of ₹${paymentDetails.plan.price} Successful!`);
      setShowPaymentModal(false);
      setPaymentDetails(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Recharge Confirmation Failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center p-10">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map(plan => (
          <div key={plan._id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 overflow-hidden relative group">
            {/* Top Brand Strip */}
            <div className={`h-1.5 w-full bg-gradient-to-r from-blue-500 to-indigo-600`}></div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{plan.company?.name || 'Operator'}</span>
                  <h3 className="font-bold text-gray-800 text-lg">{plan.name}</h3>
                </div>
                <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                  {plan.dataBenefit}
                </div>
              </div>

              <div className="flex items-baseline mb-6">
                <span className="text-lg font-bold text-gray-500 mr-1">₹</span>
                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-gray-400 text-[10px] font-bold uppercase mb-1">Validity</span>
                  <span className="font-bold text-gray-800">{plan.validityDays} Days</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-gray-400 text-[10px] font-bold uppercase mb-1">Voice</span>
                  <span className="font-bold text-gray-800 text-sm text-center">{plan.voiceBenefit}</span>
                </div>
              </div>

              <button
                onClick={() => handleRechargeClick(plan)}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <FaBolt /> RECHARGE NOW
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <RechargeModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onConfirm={handleRechargeConfirm}
          loading={processing}
        />
      )}

      {/* Payment Modal */}
      {showPaymentModal && clientSecret && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
            >
              <FaTimes size={20} />
            </button>

            <h3 className="text-2xl font-bold mb-6 text-gray-800">Payment</h3>

            <div className="bg-blue-50 p-4 rounded-xl mb-6">
              <div className="text-sm text-gray-500 mb-1">Paying for</div>
              <div className="font-bold text-lg text-gray-800">{paymentDetails?.plan?.name}</div>
              <div className="text-2xl font-extrabold text-blue-600">₹{paymentDetails?.plan?.price}</div>
            </div>

            {/* Stripe Container */}
            <StripeContainer clientSecret={clientSecret} onSuccess={handlePaymentSuccess} />
          </div>
        </div>
      )}

    </>
  );
}
