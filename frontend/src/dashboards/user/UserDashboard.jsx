import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaWallet, FaBolt, FaGift, FaHistory, FaUserCircle, FaSignOutAlt, FaSearch } from 'react-icons/fa';
import UserPlans from './UserPlans';
import UserOffers from './UserOffers';
import UserHistory from './UserHistory';
import { Toaster } from 'react-hot-toast';

// Quick Banner Component
const PromoBanner = () => (
  <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl mb-10 relative overflow-hidden">
    <div className="relative z-10">
       <span className="bg-white/20 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">Special Offer</span>
       <h2 className="text-3xl font-bold mb-2">Get 50% Cashback on First Recharge</h2>
       <p className="text-indigo-100 mb-6 max-w-md">Use code <span className="font-mono font-bold bg-white/10 px-2 py-0.5 rounded">NEWUSER50</span> to get exciting rewards on your first recharge of ₹199 or more.</p>
       <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-md">
         Recharge Now
       </button>
    </div>
    {/* Decorative Circles */}
    <div className="absolute -right-10 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
    <div className="absolute top-10 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"></div>
  </div>
);

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: <FaWallet /> },
    { id: 'plans', label: 'All Plans', icon: <FaBolt /> },
    { id: 'offers', label: 'Offers', icon: <FaGift /> },
    { id: 'history', label: 'My History', icon: <FaHistory /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
             {/* Logo */}
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                 R
               </div>
               <span className="text-xl font-extrabold text-gray-800 tracking-tight">Recharge<span className="text-indigo-600">Portal</span></span>
             </div>

             {/* Desktop Nav */}
             <div className="hidden md:flex items-center space-x-1 bg-gray-100/50 p-1.5 rounded-2xl">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                       activeTab === item.id 
                       ? 'bg-white text-indigo-600 shadow-sm' 
                       : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'
                    }`}
                  >
                     {item.icon}
                     {item.label}
                  </button>
                ))}
             </div>

             {/* User Profile */}
             <div className="flex items-center gap-4">
                <div className="hidden md:block text-right">
                   <p className="text-sm font-bold text-gray-800">{user?.name}</p>
                   <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 border-2 border-white shadow-sm">
                   <FaUserCircle size={24} />
                </div>
                <button 
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                   <FaSignOutAlt size={20} />
                </button>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
         {activeTab === 'home' && (
           <div className="animate-fade-in-up">
              <PromoBanner />
              
              <div className="mb-8">
                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button onClick={() => setActiveTab('plans')} className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center gap-3 group">
                       <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          <FaBolt />
                       </div>
                       <span className="font-bold text-gray-700">Prepaid</span>
                    </button>
                    <button className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center gap-3 group">
                       <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          <FaWallet />
                       </div>
                       <span className="font-bold text-gray-700">Postpaid</span>
                    </button>
                    <button onClick={() => setActiveTab('offers')} className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center gap-3 group">
                       <div className="w-14 h-14 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          <FaGift />
                       </div>
                       <span className="font-bold text-gray-700">Offers</span>
                    </button>
                    <button onClick={() => setActiveTab('history')} className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center gap-3 group">
                       <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          <FaHistory />
                       </div>
                       <span className="font-bold text-gray-700">History</span>
                    </button>
                 </div>
              </div>

              <div>
                 <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Recommended Plans</h2>
                    <button onClick={() => setActiveTab('plans')} className="text-indigo-600 font-semibold hover:underline">View All</button>
                 </div>
                 {/* Reusing UserPlans but conceptually a filtered view - for now just showing full list or we could pass a prop. 
                     For simplicity in this step, we'll just render UserPlans but imagine it's filtered. 
                 */}
                 <UserPlans />
              </div>
           </div>
         )}

         {activeTab === 'plans' && (
            <div className="animate-fade-in">
               <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800">All Recharge Plans</h2>
                  <div className="relative">
                     <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                     <input type="text" placeholder="Search plans..." className="pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64" />
                  </div>
               </div>
               <UserPlans />
            </div>
         )}

         {activeTab === 'offers' && (
            <div className="animate-fade-in">
               <h2 className="text-3xl font-bold text-gray-800 mb-8">Exclusive Offers</h2>
               <UserOffers />
            </div>
         )}
         
         {activeTab === 'history' && (
            <div className="animate-fade-in">
               <h2 className="text-3xl font-bold text-gray-800 mb-8">Transaction History</h2>
               <UserHistory />
            </div>
         )}
      </main>
    </div>
  );
}
