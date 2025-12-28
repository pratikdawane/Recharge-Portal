import React from 'react';
import { motion } from 'framer-motion';
import { FaTag, FaClock, FaCheckCircle, FaStar, FaBuilding, FaWallet } from 'react-icons/fa';

/**
 * OfferCard Component - A premium, "reel-like" card for recharge offers.
 * 
 * @param {Object} offer - The offer data object.
 * @param {React.ReactNode} actions - Action buttons/elements to show at the bottom.
 */
export default function OfferCard({ offer, actions, onCopy }) {
    const {
        title,
        benefits,
        discountPercent,
        discountAmount,
        rechargeAmount,
        validTill,
        company,
        offerCode,
        planType
    } = offer;

    const companyName = company?.name || 'Global Offer';
    const displayDiscount = discountPercent > 0 ? `${discountPercent}% OFF` : `₹${discountAmount} OFF`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.4 }}
            className="group relative h-[340px] w-full max-w-[280px] mx-auto rounded-xl overflow-hidden shadow-xl border border-white/20 bg-gray-900"
        >
            {/* Promo Badge */}
            {/* {offerCode && (
                <div className="absolute top-2 right-2 z-20 bg-yellow-400 text-gray-900 text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-lg transform rotate-3 flex items-center gap-0.5">
                    <FaTag size={8} /> PROMO
                </div>
            )} */}

            {/* Background Gradient & Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 opacity-90 transition-transform group-hover:scale-105 duration-700"></div>

            {/* Animated Glow Overlay */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-10 blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>

            {/* Card Content Overlay */}
            <div className="relative h-full w-full p-3.5 flex flex-col justify-between z-10 text-white">

                {/* Header: Plan Type & Validity ( Time ) */}
                <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-1.5 py-0.5 rounded-full border border-white/30">
                        <FaStar className="text-yellow-300 text-[8px]" />
                        <span className="text-[8px] font-bold uppercase tracking-widest">{planType || 'Premium'}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[9px] font-medium opacity-80 bg-black/20 px-1.5 py-0.5 rounded-lg">
                        <FaClock className="text-pink-300 size-2" />
                        {validTill ? new Date(validTill).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : 'Limited'}
                    </div>
                </div>

                {/* Brand & Price Context */}
                <div className="mb-0.5">
                    <div className="flex items-center gap-1 mb-0.5">
                        <div className="p-0.5 bg-white/10 rounded-md backdrop-blur-sm border border-white/20">
                            <FaBuilding className="text-cyan-300 size-2" />
                        </div>
                        <span className="text-[9px] font-black text-cyan-100 uppercase tracking-tight">{companyName}</span>
                    </div>
                    {rechargeAmount > 0 && (
                        <div className="flex items-baseline gap-1">
                            <span className="text-[8px] opacity-70">On</span>
                            <span className="text-[10px] font-black text-white">₹{rechargeAmount}</span>
                            <span className="text-[8px] opacity-70">Plan</span>
                        </div>
                    )}
                </div>

                {/* Central visual: Hero Discount */}
                <div className="flex-1 flex flex-col justify-center items-center py-1 text-center">
                    <motion.div
                        animate={{ scale: [1, 1.03, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="text-3xl font-black italic tracking-tighter drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-t from-white to-gray-200"
                    >
                        {displayDiscount}
                    </motion.div>
                    <h3 className="mt-0.5 text-sm font-extrabold line-clamp-1 leading-tight drop-shadow-md">
                        {title}
                    </h3>
                </div>

                {/* Benefits & Code Section */}
                <div className="space-y-2.5 pt-2.5 border-t border-white/10">
                    <div className="bg-black/30 backdrop-blur-sm p-1.5 rounded-lg border border-white/5 group-hover:border-white/20 transition-colors">
                        <div className="flex items-center gap-1 mb-0.5">
                            <FaCheckCircle className="text-emerald-400 text-[8px]" />
                            <span className="text-[8px] font-black text-emerald-200 uppercase">Perks</span>
                        </div>
                        <p className="text-[9px] text-blue-50/80 leading-tight line-clamp-1 font-medium italic">
                            {benefits || 'Unlock exclusive benefits...'}
                        </p>
                    </div>

                    {/* Coupon/Offer Code Visual - Always Visible */}
                    <div
                        onClick={() => onCopy && offerCode && onCopy(offerCode)}
                        className={`relative group/code flex flex-col gap-0.5 bg-white text-gray-900 rounded-lg px-2.5 py-1.5 border-2 border-transparent transition-all shadow-inner ${offerCode ? 'cursor-pointer hover:border-cyan-400 active:scale-95' : ''}`}
                    >
                        <span className="text-[8px] font-black text-indigo-600 uppercase tracking-tighter leading-none flex justify-between">
                            PROMO CODE
                            {offerCode && <span className="text-[6px] opacity-40">CLICK TO COPY</span>}
                        </span>
                        <div className="flex justify-between items-center">
                            <span className="font-mono font-black text-sm tracking-[1px]">
                                {offerCode || 'AUTO-APPLY'}
                            </span>
                            <FaTag className="text-indigo-600 size-2.5 flex-shrink-0" />
                        </div>
                        <div className="absolute -right-1 -top-1 bg-cyan-400 w-2 h-2 rounded-full border border-indigo-600"></div>
                    </div>

                    {/* Actions Slot */}
                    {actions && (
                        <div className="pt-0.5">
                            {actions}
                        </div>
                    )}
                </div>
            </div>

            {/* Decorative Circles - Smaller */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
        </motion.div>
    );
}
