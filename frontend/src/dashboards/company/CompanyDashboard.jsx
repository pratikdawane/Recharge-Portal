import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from '../../api/axiosInstance';
import {
  FaBox,
  FaUsers,
  FaClipboardList,
  FaTags,
  FaChartLine,
  FaWallet,
  FaCheckCircle,
  FaSignOutAlt,
  FaBuilding,
  FaEnvelope
} from 'react-icons/fa';

// Sub-components (Lazy or direct import)
import ManagePlans from './ManagePlans';
import Orders from './Orders';
// We will create these shortly
import ManageOffers from './ManageOffers';
import Customers from './Customers';

const StatsCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-full ${color} text-white text-xl shadow-md`}>
      {icon}
    </div>
  </div>
);

export default function CompanyDashboard() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalPlans: 0,
    activePlans: 0,
    totalOrders: 0,
    totalRevenue: 0,
    successRate: 0,
    activeOffers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchStats();
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/company/stats');
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch stats", err);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaChartLine /> },
    { id: 'plans', label: 'Manage Plans', icon: <FaBox /> },
    { id: 'offers', label: 'My Offers', icon: <FaTags /> },
    { id: 'orders', label: 'Order History', icon: <FaClipboardList /> },
    { id: 'customers', label: 'My Customers', icon: <FaUsers /> },
  ];

  /* ------------------- RENDER HELPERS ------------------- */

  const renderContent = () => {
    switch (activeTab) {
      case 'plans':
        return <ManagePlans />;
      case 'offers':
        return <ManageOffers />;
      case 'orders':
        return <Orders />;
      case 'customers':
        return <Customers />;
      default:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatsCard
                title="Total Revenue"
                value={`₹${stats.totalRevenue?.toLocaleString()}`}
                icon={<FaWallet />}
                color="bg-emerald-500"
              />
              <StatsCard
                title="Active Plans"
                value={stats.activePlans}
                icon={<FaCheckCircle />}
                color="bg-blue-500"
              />
              <StatsCard
                title="Total Orders"
                value={stats.totalOrders}
                icon={<FaClipboardList />}
                color="bg-purple-500"
              />
              <StatsCard
                title="Success Rate"
                value={`${stats.successRate}%`}
                icon={<FaChartLine />}
                color="bg-orange-500"
              />
              <StatsCard
                title="Active Offers"
                value={stats.activeOffers}
                icon={<FaTags />}
                color="bg-pink-500"
              />
              <StatsCard
                title="Total Plans"
                value={stats.totalPlans}
                icon={<FaBox />}
                color="bg-indigo-500"
              />
            </div>

            {/* Recent Activity / Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
              <h3 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h3>
              <p className="opacity-90">
                You are managing <strong>{user?.companyName || user?.company?.name || 'your company'}</strong>.
                Keep track of your sales and manage your recharge plans efficiently.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-40 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 h-screen flex flex-col`}>

        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-100 flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            C
          </div>
          <span className="font-bold text-gray-800 text-lg">Company Portal</span>
        </div>

        {/* Navigation Area - Scrollable */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer - Fixed at Bottom */}
        <div className="p-4 border-t border-gray-100 space-y-3 bg-gray-50/50 shrink-0">
          {user && (
            <div className="bg-white p-3 rounded-xl space-y-2 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-gray-800 font-bold">
                <FaBuilding className="text-indigo-500" />
                <span className="truncate" title={user.companyName || user.company?.name || 'Company Name'}>
                  {user.companyName || user.company?.name || 'Company Name'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                <FaUsers className="text-indigo-400" />
                <span className="truncate" title={user.name}>{user.name}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FaEnvelope className="text-indigo-300" />
                <span className="truncate" title={user.email}>{user.email}</span>
              </div>
            </div>
          )}

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors font-bold border border-red-100 bg-white shadow-sm hover:shadow-md"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 md:ml-64 overflow-y-auto pt-16 md:pt-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Mobile Header (fixed) */}
          <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                  aria-label="Open menu"
                >
                  ☰
                </button>
                <h1 className="text-lg font-bold text-gray-800">Company Portal</h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs font-bold text-indigo-600 truncate bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                  {user?.companyName || user?.company?.name || ''}
                </div>
              </div>
            </div>
          </div>

          {renderContent()}
        </div>
      </main>
    </div>
  );
}
