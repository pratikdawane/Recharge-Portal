import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa';

const AdminSidebar = ({ 
    sidebarOpen, 
    setSidebarOpen, 
    view, 
    setView, 
    stats, 
    autoRefresh, 
    setAutoRefresh, 
    handleLogout 
}) => {
    const sidebarItems = [
        { id: 'overview', label: 'Overview', icon: '📊' },
        { id: 'companies', label: 'Companies', icon: '🏢' },
        { id: 'users', label: 'Users', icon: '👥' },
        { id: 'plans', label: 'Recharge Plans', icon: '📱' },
        { id: 'offers', label: 'Offers & Commissions', icon: '🎁' },
        { id: 'transactions', label: 'Transactions', icon: '💰' },
        { id: 'analytics', label: 'Analytics', icon: '📈' },
    ];

    return (
        <>
            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 text-gray-800
                transform transition-all duration-300 ease-in-out z-40
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0 md:fixed md:top-0 md:left-0 md:h-screen md:flex md:flex-col
                shadow-xl h-screen
            `}>
                {/* Sidebar Header */}
                <div className="p-5 border-b border-gray-100 flex items-center gap-3 bg-white shrink-0">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
                        <span className="text-sm">⚡</span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-800 tracking-tight">Recharge Portal</h2>
                </div>

                {/* Navigation - Independent Scroll */}
                <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 hover:scrollbar-thumb-gray-300">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setView(item.id);
                                setSidebarOpen(false);
                            }}
                            className={`
                                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                                transition-all duration-200 font-medium text-sm group
                                ${view === item.id 
                                    ? 'bg-indigo-50 text-indigo-600 shadow-sm ring-1 ring-indigo-100' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }
                            `}
                        >
                            <span className={`text-lg transition-transform duration-200 ${view === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                                {item.icon}
                            </span>
                            <span className="font-medium">{item.label}</span>
                            
                            {/* Badges */}
                            {item.id === 'companies' && stats?.pendingCompanies > 0 && (
                                <span className="ml-auto px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full shadow-sm">
                                    {stats.pendingCompanies}
                                </span>
                            )}
                            {item.id === 'users' && stats?.totalUsers > 0 && view !== 'users' && (
                                <span className="ml-auto px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                                    {stats.totalUsers}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                {/* Sidebar Footer - Fixed at Bottom */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/50 shrink-0 space-y-4">
                    {/* Auto Refresh Toggle */}
                    <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                            <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                            Live Updates
                            </div>
                            <button
                            onClick={() => setAutoRefresh(!autoRefresh)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                                autoRefresh ? 'bg-indigo-600' : 'bg-gray-300'
                            }`}
                            >
                            <span className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
                                autoRefresh ? 'translate-x-5' : 'translate-x-1'
                            }`} />
                            </button>
                    </div>
                    
                    {/* Admin Profile & Logout */}
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
                                A
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-gray-900 truncate">Administrator</p>
                                <p className="text-xs text-gray-500 truncate">admin@portal.com</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors font-medium text-xs uppercase tracking-wide group"
                        >
                            <FaSignOutAlt />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div 
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden transition-all duration-300"
                />
            )}
        </>
    );
};

export default AdminSidebar;
