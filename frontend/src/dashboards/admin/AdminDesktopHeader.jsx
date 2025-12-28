import React from 'react';

const AdminDesktopHeader = ({ view, autoRefresh, lastUpdated, onRefresh }) => {
    return (
        <div className="hidden md:block md:fixed md:top-0 md:left-64 md:right-0 z-30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between mb-0 p-4 bg-white rounded-2xl shadow-sm">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                    {view === 'overview' && 'Dashboard Overview'}
                    {view === 'companies' && 'Company Management'}
                    {view === 'users' && 'User Management'}
                    {view === 'plans' && 'Recharge Plans Management'}
                    {view === 'offers' && 'Offers & Commissions'}
                    {view === 'transactions' && 'Transaction History'}
                    {view === 'analytics' && 'Analytics & Reports'}
                </h1>
                <div className="flex items-center space-x-3 mt-1 text-sm">
                    <span className="text-gray-500">
                        {view === 'overview' && 'Real-time dashboard metrics'}
                        {view === 'companies' && 'Approve, manage and monitor companies'}
                        {view === 'users' && 'View and manage all users'}
                        {view === 'plans' && 'Control recharge plan availability'}
                        {view === 'offers' && 'Manage offers and commission rates'}
                        {view === 'transactions' && 'Monitor all platform transactions'}
                        {view === 'analytics' && 'Revenue and performance insights'}
                    </span>
                    {autoRefresh && (
                        <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-full font-medium border border-green-100 animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                            <span className="text-xs uppercase tracking-wider">Live</span>
                        </div>
                    )}
                    <span className="text-gray-400">
                        Last synced: {lastUpdated.toLocaleTimeString()}
                    </span>
                </div>
            </div>
            <div className="flex items-center space-x-4">
               
                    </div>
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={onRefresh}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors duration-200"
                        >
                            🔄 Refresh
                        </button>
                        <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                                A
                            </div>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDesktopHeader;
