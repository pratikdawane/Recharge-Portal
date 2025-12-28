import React from 'react';
import { toast } from 'react-hot-toast';
import UserDetailsModal from '../../components/UserDetailsModal';
import PlanDetailsModal from '../../components/PlanDetailsModal';
import OfferCard from '../../components/OfferCard';
import { FaCopy, FaToggleOn, FaToggleOff, FaTrash } from 'react-icons/fa';

const AdminContent = ({
    view,
    stats,
    companies,
    users,
    plans,
    offers,
    transactions,
    analytics,
    // Filters
    companyFilter,
    setCompanyFilter,
    planFilter,
    setPlanFilter,
    // Toggle View Handlers
    setView,
    // Selection State (for internal modals)
    selectedUser,
    setSelectedUser,
    selectedPlan,
    setSelectedPlan,
    // Company Handlers
    handleApproveCompany,
    handleRejectCompany,
    handleBlockCompany,
    handleToggleCompany,
    handleViewCompanyDetails,
    handleDeleteCompany,
    // User Handlers
    handleViewUserDetails,
    handleBlockUser,
    handleDeleteUser,
    // Plan Handlers
    handleApprovePlan,
    handleRejectPlan,
    handleTogglePlan,
    handleDeletePlan,
    handleViewPlanDetails,
    // Offer Handlers
    handleToggleOffer,
    handleDeleteOffer
}) => {
    const [processingIds, setProcessingIds] = React.useState([]);

    const copyCode = (code) => {
        if (!code) return;
        navigator.clipboard.writeText(code);
        toast.success(<span>Coupon <b>{code}</b> copied!</span>, { icon: '✂️' });
    };

    const markProcessing = (id) => setProcessingIds(prev => Array.from(new Set([...prev, id])));
    const unmarkProcessing = (id) => setProcessingIds(prev => prev.filter(x => x !== id));

    // Show a confirmation using react-hot-toast and return a Promise<boolean>
    const showConfirm = (message) => new Promise((resolve) => {
        let toastId;
        toastId = toast((t) => (
            <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-800">{message}</div>
                <div className="ml-2 flex items-center space-x-2">
                    <button
                        onClick={() => { toast.dismiss(toastId); resolve(true); }}
                        className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm"
                    >
                        Yes
                    </button>
                    <button
                        onClick={() => { toast.dismiss(toastId); resolve(false); }}
                        className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md text-sm"
                    >
                        No
                    </button>
                </div>
            </div>
        ), { duration: Infinity });
    });

    const confirmAndApprove = async (id) => {
        const ok = await showConfirm('Approve this company? This will make it active on the platform.');
        if (!ok) return;
        try {
            markProcessing(id);
            await handleApproveCompany(id);
        } catch (err) {
            console.error(err);
            toast.error('Failed to approve company');
        } finally {
            unmarkProcessing(id);
        }
    };

    const confirmAndReject = async (id) => {
        const ok = await showConfirm('Reject this company? This will mark it as rejected.');
        if (!ok) return;
        try {
            markProcessing(id);
            await handleRejectCompany(id);
        } catch (err) {
            console.error(err);
            toast.error('Failed to reject company');
        } finally {
            unmarkProcessing(id);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Content Views */}
            {view === 'overview' && (
                <div className="space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-xl bg-blue-50">
                                    <span className="text-2xl text-blue-600">👥</span>
                                </div>
                                <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">Live</span>
                            </div>
                            <div className="text-sm text-gray-500">Total Users</div>
                            <div className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalUsers ?? '-'}</div>
                        </div>
                        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-xl bg-purple-50">
                                    <span className="text-2xl text-purple-600">🏢</span>
                                </div>
                                <div className="text-xs text-gray-500">
                                    <div className="text-yellow-600 font-medium">{stats?.pendingCompanies ?? 0} Pending</div>
                                </div>
                            </div>
                            <div className="text-sm text-gray-500">Total Companies</div>
                            <div className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalCompanies ?? '-'}</div>
                        </div>
                        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-xl bg-green-50">
                                    <span className="text-2xl text-green-600">💰</span>
                                </div>
                                <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">₹{stats?.todayRevenue ?? 0}</span>
                            </div>
                            <div className="text-sm text-gray-500">Total Revenue</div>
                            <div className="text-3xl font-bold text-gray-800 mt-2">₹{stats?.totalRevenue ?? 0}</div>
                        </div>
                        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-xl bg-indigo-50">
                                    <span className="text-2xl text-indigo-600">📊</span>
                                </div>
                                <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">{stats?.successRate ?? 0}%</span>
                            </div>
                            <div className="text-sm text-gray-500">Success Rate</div>
                            <div className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalTransactions ?? 0}</div>
                            <div className="text-xs text-gray-500 mt-1">transactions</div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <button
                                onClick={() => {
                                    setCompanyFilter('pending');
                                    setView('companies');
                                }}
                                className="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-xl transition-colors"
                            >
                                <div className="text-2xl mb-2">⏳</div>
                                <div className="text-sm font-medium text-gray-700">Pending Companies</div>
                                <div className="text-2xl font-bold text-yellow-600">{stats?.pendingCompanies ?? 0}</div>
                            </button>
                            <button
                                onClick={() => setView('users')}
                                className="p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                            >
                                <div className="text-2xl mb-2">👥</div>
                                <div className="text-sm font-medium text-gray-700">Manage Users</div>
                                <div className="text-2xl font-bold text-blue-600">{stats?.totalUsers ?? 0}</div>
                            </button>
                            <button
                                onClick={() => setView('offers')}
                                className="p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
                            >
                                <div className="text-2xl mb-2">🎁</div>
                                <div className="text-sm font-medium text-gray-700">Manage Offers</div>
                                <div className="text-2xl font-bold text-purple-600">{offers.length}</div>
                            </button>
                            <button
                                onClick={() => setView('analytics')}
                                className="p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
                            >
                                <div className="text-2xl mb-2">📈</div>
                                <div className="text-sm font-medium text-gray-700">View Analytics</div>
                                <div className="text-sm font-bold text-green-600">Reports</div>
                            </button>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
                        <div className="space-y-3">
                            {transactions.slice(0, 5).map(txn => (
                                <div key={txn._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <div>
                                        <div className="font-medium text-sm">{txn._id.substring(0, 8)}...</div>
                                        <div className="text-xs text-gray-500">{new Date(txn.createdAt).toLocaleString()}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">₹{txn.amount}</div>
                                        <span className={`text-xs px-2 py-1 rounded-full ${txn.status === 'success' ? 'bg-green-100 text-green-800' :
                                            txn.status === 'failed' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {txn.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {view === 'companies' && (
                <div className="space-y-4">
                    {/* Filter tabs */}
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex flex-wrap gap-2">
                            {['all', 'pending', 'approved', 'rejected'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => {
                                        setCompanyFilter(filter);
                                        // Note: fetchCompanies calling logic is in parent, parent should watch filter change or we trust auto-refresh/parent prop update 
                                        // Actually `handleFilterChange` wasn't passed, just setCompanyFilter. 
                                        // In original code: onClick={() => { setCompanyFilter(filter); fetchCompanies(filter); }}
                                        // I cannot call fetchCompanies here.
                                        // I should probably ask parent to handle this side effect or rely on useEffect in parent.
                                        // Original useEffect [autoRefresh, view, companyFilter] (line 121) handles it! 
                                        // BUT immediate click fetch? Original line 764: setCompanyFilter(filter); fetchCompanies(filter);
                                        // I will rely on useEffect in parent for 'companyFilter' change which triggers fetch?
                                        // Wait, line 121 in AdminDashboard depends on 'companyFilter'. So setCompanyFilter(filter) will trigger the effect! 
                                        // Perfect.
                                    }}
                                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${companyFilter === filter
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                    {filter === 'pending' && stats?.pendingCompanies > 0 && (
                                        <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                            {stats.pendingCompanies}
                                        </span>
                                    )}
                                    {filter === 'approved' && (
                                        <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                            {companies.filter(c => c.approvalStatus === 'approved').length}
                                        </span>
                                    )}
                                    {filter === 'rejected' && (
                                        <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                            {companies.filter(c => c.approvalStatus === 'rejected').length}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Companies list */}
                    {companies.map(c => (
                        <div key={c._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                                        <span className="text-2xl">🏢</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-lg">{c.name}</div>
                                        <div className="text-sm text-gray-500">Code: {c.code}</div>
                                        {c.contactEmail && (
                                            <div className="text-xs text-gray-400">{c.contactEmail}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center flex-wrap gap-3">
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${c.approvalStatus === 'approved' ? 'bg-green-100 text-green-800' :
                                        c.approvalStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                        {c.approvalStatus.charAt(0).toUpperCase() + c.approvalStatus.slice(1)}
                                    </span>
                                    {c.isBlocked && (
                                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                                            Blocked
                                        </span>
                                    )}
                                    {!c.isEnabled && (
                                        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                                            Disabled
                                        </span>
                                    )}
                                    {c.approvalStatus === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => confirmAndApprove(c._id)}
                                                disabled={processingIds.includes(c._id)}
                                                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 disabled:opacity-60"
                                            >
                                                {processingIds.includes(c._id) ? <svg className="animate-spin h-4 w-4 mr-1" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"></path></svg> : <span>✓</span>}
                                                <span>Approve</span>
                                            </button>
                                            <button
                                                onClick={() => confirmAndReject(c._id)}
                                                disabled={processingIds.includes(c._id)}
                                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 disabled:opacity-60"
                                            >
                                                {processingIds.includes(c._id) ? <svg className="animate-spin h-4 w-4 mr-1" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"></path></svg> : <span>✗</span>}
                                                <span>Reject</span>
                                            </button>
                                        </>
                                    )}
                                    {c.approvalStatus === 'approved' && (
                                        <>
                                            <button
                                                onClick={() => confirmAndReject(c._id)}
                                                disabled={processingIds.includes(c._id)}
                                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-60"
                                            >
                                                {processingIds.includes(c._id) ? <svg className="animate-spin h-4 w-4 mr-1" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"></path></svg> : 'Reject'}
                                            </button>
                                        </>
                                    )}
                                    {c.approvalStatus === 'rejected' && (
                                        <>
                                            <button
                                                onClick={() => confirmAndApprove(c._id)}
                                                disabled={processingIds.includes(c._id)}
                                                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-60"
                                            >
                                                {processingIds.includes(c._id) ? <svg className="animate-spin h-4 w-4 mr-1" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"></path></svg> : 'Approve'}
                                            </button>
                                        </>
                                    )}
                                    {c.approvalStatus === 'approved' && (
                                        <>
                                            <button
                                                onClick={() => handleToggleCompany(c._id)}
                                                className={`px-4 py-2 ${c.isEnabled
                                                    ? 'bg-orange-600 hover:bg-orange-700'
                                                    : 'bg-green-600 hover:bg-green-700'
                                                    } text-white rounded-lg font-medium transition-colors duration-200`}
                                            >
                                                {c.isEnabled ? 'Disable' : 'Enable'}
                                            </button>
                                            <button
                                                onClick={() => handleBlockCompany(c._id, !c.isBlocked)}
                                                className={`px-4 py-2 ${c.isBlocked ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'} text-white rounded-lg font-medium transition-colors duration-200`}
                                            >
                                                {c.isBlocked ? 'Unblock' : 'Block'}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={() => handleViewCompanyDetails(c._id)}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
                                    >
                                        Details
                                    </button>
                                    <button
                                        onClick={() => handleDeleteCompany(c._id)}
                                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors duration-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {view === 'users' && (
                <div className="space-y-4">
                    {/* Users Header */}
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">All Users</h3>
                                <p className="text-sm text-gray-500 mt-1">Total: {users.length} users</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                                    Active: {users.filter(u => u.status === 'active').length}
                                </span>
                                <span className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium">
                                    Blocked: {users.filter(u => u.isBlocked).length}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Users List */}
                    {users.map(user => (
                        <div key={user._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
                                        <span className="text-2xl">👤</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-lg text-gray-800">{user.name}</div>
                                        <div className="text-sm text-gray-500">{user.email}</div>
                                        <div className="text-xs text-gray-400 mt-1">
                                            Joined: {new Date(user.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center flex-wrap gap-3">
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${user.status === 'active' ? 'bg-green-100 text-green-800' :
                                        user.status === 'blocked' ? 'bg-red-100 text-red-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                                    </span>
                                    {user.isBlocked && (
                                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                                            Blocked
                                        </span>
                                    )}
                                    <button
                                        onClick={() => handleViewUserDetails(user._id)}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
                                    >
                                        Details
                                    </button>
                                    <button
                                        onClick={() => handleBlockUser(user._id, !user.isBlocked)}
                                        className={`px-4 py-2 ${user.isBlocked ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'} text-white rounded-lg font-medium transition-colors duration-200`}
                                    >
                                        {user.isBlocked ? 'Unblock' : 'Block'}
                                    </button>
                                    <button
                                        onClick={() => handleDeleteUser(user._id)}
                                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors duration-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Empty State */}
                    {users.length === 0 && (
                        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <div className="text-6xl mb-4">👥</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Users Found</h3>
                            <p className="text-gray-500">There are no users in the system yet.</p>
                        </div>
                    )}
                </div>
            )}

            {view === 'plans' && (
                <div className="space-y-4">
                    {/* Filter tabs */}
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex flex-wrap gap-2">
                            {['all', 'pending', 'active'].map(filter => {
                                const pendingCount = plans.filter(p => !p.isApproved).length;
                                return (
                                    <button
                                        key={filter}
                                        onClick={() => setPlanFilter(filter)}
                                        className={`px-6 py-2 rounded-lg font-medium transition-colors ${planFilter === filter
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                        {filter === 'pending' && pendingCount > 0 && (
                                            <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                                {pendingCount}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {plans
                            .filter(p => {
                                if (planFilter === 'pending') return !p.isApproved;
                                if (planFilter === 'active') return p.isApproved && p.isEnabled;
                                return true;
                            })
                            .map(plan => (
                                <div key={plan._id} className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
                                    <div className={`h-2 w-full ${plan.isApproved ? (plan.isEnabled ? 'bg-green-500' : 'bg-red-500') : 'bg-yellow-500'}`} />
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold text-xl text-gray-800">{plan.name}</h3>
                                                <div className="text-sm text-gray-500 font-medium">
                                                    {plan.company?.name || 'Unknown Company'}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-indigo-600">₹{plan.price}</div>
                                                <div className="text-xs text-gray-400">{plan.validityDays} days</div>
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-6">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <span className="w-20 text-gray-400">Data</span>
                                                <span className="font-medium">{plan.dataBenefit}</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <span className="w-20 text-gray-400">Voice</span>
                                                <span className="font-medium">{plan.voiceBenefit}</span>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 pt-4 border-t border-gray-100">
                                            {/* Approval Actions */}
                                            {!plan.isApproved ? (
                                                <>
                                                    <button
                                                        onClick={() => handleApprovePlan(plan._id)}
                                                        className="flex-1 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-1"
                                                    >
                                                        <span>✓</span> Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectPlan(plan._id)}
                                                        className="flex-1 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-1"
                                                    >
                                                        <span>✗</span> Reject
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => handleViewPlanDetails(plan._id)}
                                                        className="flex-1 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-lg font-medium text-sm transition-colors"
                                                    >
                                                        Details
                                                    </button>
                                                    <button
                                                        onClick={() => handleTogglePlan(plan._id)}
                                                        className={`flex-1 py-2 rounded-lg font-medium transition-colors text-sm ${plan.isEnabled
                                                            ? 'bg-orange-50 text-orange-600 hover:bg-orange-100'
                                                            : 'bg-green-50 text-green-600 hover:bg-green-100'
                                                            }`}
                                                    >
                                                        {plan.isEnabled ? 'Disable' : 'Enable'}
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeletePlan(plan._id)}
                                                        className="py-2 px-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                        title="Delete Plan"
                                                    >
                                                        🗑️
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Status Badge */}
                                    <div className="absolute top-4 right-4">
                                        {!plan.isApproved ? (
                                            <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full border border-yellow-200 shadow-sm">
                                                Pending
                                            </span>
                                        ) : !plan.isEnabled && (
                                            <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full border border-red-200">
                                                Disabled
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            )}

            {/* User Details Modal */}
            {selectedUser && (
                <UserDetailsModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onBlock={handleBlockUser}
                    onDelete={handleDeleteUser}
                />
            )}


            {/* Plan Details Modal */}
            {selectedPlan && (
                <PlanDetailsModal
                    plan={selectedPlan}
                    onClose={() => setSelectedPlan(null)}
                    onToggle={handleTogglePlan}
                    onDelete={handleDeletePlan}
                />
            )}

            {view === 'offers' && (
                <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold mb-2">Offers Management</h3>
                        <p className="text-sm text-gray-600">Control promotional offers and commission settings for all companies</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offers.map(offer => (
                            <div key={offer._id} className="relative">
                                {/* Status Badge Overlay - Specific to Admin Management */}
                                <div className={`absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-[10px] font-black border backdrop-blur-md shadow-lg transition-all ${offer.isActive
                                        ? 'bg-green-500/20 text-green-100 border-green-500/30'
                                        : 'bg-red-500/20 text-red-100 border-red-500/30'
                                    }`}>
                                    {offer.isActive ? 'ACTIVE' : 'INACTIVE'}
                                </div>

                                <OfferCard
                                    offer={offer}
                                    onCopy={copyCode}
                                    actions={
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleToggleOffer(offer._id, !offer.isActive)}
                                                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-black transition-all border ${offer.isActive
                                                        ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                                                        : 'bg-indigo-500 hover:bg-indigo-600 text-white border-transparent'
                                                    }`}
                                            >
                                                {offer.isActive ? <FaToggleOn size={14} /> : <FaToggleOff size={14} />}
                                                {offer.isActive ? 'DEACTIVATE' : 'ACTIVATE'}
                                            </button>

                                            <button
                                                onClick={() => handleDeleteOffer(offer._id)}
                                                className="p-2 bg-red-500/20 hover:bg-red-500 text-white rounded-lg border border-red-500/30 transition-all"
                                                title="Delete Offer"
                                            >
                                                <FaTrash size={12} />
                                            </button>
                                        </div>
                                    }
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {view === 'transactions' && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800">All Transactions</h3>
                        <p className="text-gray-500 mt-1">Complete transaction history</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Transaction ID</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map(txn => (
                                    <tr key={txn._id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-mono text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg inline-block">
                                                {txn._id?.substring(0, 8)}...
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-lg font-bold text-gray-900">₹{txn.amount}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${txn.status === 'success' ? 'bg-green-100 text-green-800' :
                                                txn.status === 'failed' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {txn.status?.charAt(0).toUpperCase() + txn.status?.slice(1) || 'Unknown'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-500">
                                                {new Date(txn.createdAt).toLocaleString()}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {view === 'analytics' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 mb-2">Total Revenue (30d)</div>
                            <div className="text-3xl font-bold text-green-600">₹{analytics?.totalRevenue ?? 0}</div>
                            <div className="text-xs text-gray-500 mt-1">{analytics?.totalOrders ?? 0} orders</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 mb-2">Success Rate</div>
                            <div className="text-3xl font-bold text-blue-600">
                                {analytics?.transactionsByStatus
                                    ? ((analytics.transactionsByStatus.success / (analytics.transactionsByStatus.success + analytics.transactionsByStatus.failed) * 100) || 0).toFixed(1)
                                    : 0}%
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                {analytics?.transactionsByStatus?.success ?? 0} / {(analytics?.transactionsByStatus?.success ?? 0) + (analytics?.transactionsByStatus?.failed ?? 0)} successful
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 mb-2">Failure Rate</div>
                            <div className="text-3xl font-bold text-red-600">
                                {analytics?.transactionsByStatus
                                    ? ((analytics.transactionsByStatus.failed / (analytics.transactionsByStatus.success + analytics.transactionsByStatus.failed) * 100) || 0).toFixed(1)
                                    : 0}%
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                {analytics?.transactionsByStatus?.failed ?? 0} failed transactions
                            </div>
                        </div>
                    </div>

                    {/* Top Companies */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4">Top Companies by Revenue</h3>
                        <div className="space-y-3">
                            {analytics?.topCompanies?.slice(0, 10).map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                            #{idx + 1}
                                        </div>
                                        <div>
                                            <div className="font-medium">{item.company?.name || 'Unknown'}</div>
                                            <div className="text-xs text-gray-500">{item.orderCount} orders</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-green-600">₹{item.totalRevenue}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminContent;
