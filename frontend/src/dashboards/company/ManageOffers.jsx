import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaPlus, FaEdit, FaTrash, FaToggleOn, FaToggleOff } from 'react-icons/fa';
import AddOfferModal from '../../components/AddOfferModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import toast from 'react-hot-toast';
import OfferCard from '../../components/OfferCard';

export default function ManageOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);

  // Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => { },
    isDanger: false
  });

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/company/offers');
      setOffers(res.data);
    } catch (err) {
      console.error("Failed to fetch offers", err);
      toast.error("Failed to fetch offers");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Offer',
      message: 'Are you sure you want to delete this offer?',
      isDanger: true,
      onConfirm: async () => {
        try {
          await axios.delete(`/company/offers/${id}`);
          toast.success("Offer deleted successfully");
          fetchOffers();
        } catch (err) {
          toast.error("Failed to delete offer");
        }
      }
    });
  };

  const handleToggle = async (offer) => {
    try {
      await axios.put(`/company/offers/${offer._id}/toggle`,
        { active: !offer.isActive }
      );
      toast.success(`Offer ${!offer.isActive ? 'activated' : 'deactivated'}`);
      fetchOffers();
    } catch (err) {
      toast.error("Failed to toggle offer status");
    }
  };

  const copyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    toast.success(<span>Coupon <b>{code}</b> copied!</span>, { icon: '✂️' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Campaign Manager</h2>
          <p className="text-gray-500 text-sm">Create and manage your exclusive recharge offers</p>
        </div>
        <button
          onClick={() => { setSelectedOffer(null); setShowModal(true); }}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 w-full sm:w-auto hover:-translate-y-0.5"
        >
          <FaPlus /> Create New Offer
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {offers.length === 0 && !loading ? (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaPlus className="text-gray-300 text-2xl" />
            </div>
            <p className="text-gray-500 text-lg">No offers active. Create one to boost sales!</p>
          </div>
        ) : (
          offers.map(offer => (
            <div key={offer._id} className="relative">
              {/* Status Badge */}
              {/* <div className={`absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-[10px] font-black border backdrop-blur-md shadow-lg transition-all ${offer.isActive
                ? 'bg-green-500/20 text-green-100 border-green-500/30'
                : 'bg-red-500/20 text-red-100 border-red-500/30'
                }`}>
                {offer.isActive ? 'LIVE' : 'PAUSED'}
              </div> */}

              <OfferCard
                offer={offer}
                onCopy={copyCode}
                actions={
                  <div className="flex items-center justify-between gap-3">
                    <button
                      onClick={() => handleToggle(offer)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all border ${offer.isActive
                        ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                        : 'bg-indigo-500 hover:bg-indigo-600 text-white border-transparent'
                        }`}
                    >
                      {offer.isActive ? <FaToggleOn className="text-lg" /> : <FaToggleOff className="text-lg" />}
                      {offer.isActive ? 'Pause' : 'Activate'}
                    </button>

                    <div className="flex gap-2">
                      <button
                        onClick={() => { setSelectedOffer(offer); setShowModal(true); }}
                        className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-all"
                        title="Edit Offer"
                      >
                        <FaEdit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(offer._id)}
                        className="p-2.5 bg-red-500/20 hover:bg-red-500 text-white rounded-xl border border-red-500/30 transition-all"
                        title="Delete Offer"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </div>
                }
              />
            </div>
          ))
        )}
      </div>

      {showModal && (
        <AddOfferModal
          offer={selectedOffer}
          onClose={() => setShowModal(false)}
          onSuccess={fetchOffers}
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
