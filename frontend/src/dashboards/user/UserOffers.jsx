import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FaCopy } from 'react-icons/fa';
import toast from 'react-hot-toast';
import OfferCard from '../../components/OfferCard';

export default function UserOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/user/all-offers');
      setOffers(res.data);
    } catch (err) {
      console.error("Failed to fetch offers", err);
      toast.error("Failed to load offers");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(
      <span>Coupon <b>{code}</b> copied!</span>,
      { icon: '✂️' }
    );
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-500 font-medium">Loading Exclusive Offers...</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
      {offers.map(offer => (
        <OfferCard
          key={offer._id}
          offer={offer}
          onCopy={copyCode}
          actions={
            <button
              onClick={() => copyCode(offer.offerCode)}
              className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-3 rounded-xl border border-white/20 transition-all font-bold text-sm uppercase tracking-wider"
            >
              <FaCopy /> Copy Coupon Code
            </button>
          }
        />
      ))}
      {offers.length === 0 && (
        <div className="col-span-full text-center py-20">
          <p className="text-gray-400 text-lg">No exciting offers available right now. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
