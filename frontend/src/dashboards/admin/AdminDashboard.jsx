import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosInstance';
import CompanyDetailsModal from '../../components/CompanyDetailsModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import toast from 'react-hot-toast';

import AdminSidebar from './AdminSidebar';
import AdminDesktopHeader from './AdminDesktopHeader';
import AdminContent from './AdminContent';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('overview');
    const [stats, setStats] = useState(null);
    const [companies, setCompanies] = useState([]);
    const [users, setUsers] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [plans, setPlans] = useState([]);
    const [offers, setOffers] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [companyFilter, setCompanyFilter] = useState('all');
    const [autoRefresh, setAutoRefresh] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [planFilter, setPlanFilter] = useState('all');

    // Fetch all data
    const fetchStats = useCallback(async () => {
        try {
            const res = await api.get('/admin/stats');
            setStats(res.data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    }, []);

    const fetchCompanies = useCallback(async (status = 'all') => {
        try {
            const res = await api.get(`/admin/companies?status=${status}`);
            setCompanies(res.data);
        } catch (err) {
            console.error('Error fetching companies:', err);
        }
    }, []);

    const fetchUsers = useCallback(async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    }, []);

    const fetchTransactions = useCallback(async () => {
        try {
            const res = await api.get('/admin/transactions?limit=200');
            setTransactions(res.data);
        } catch (err) {
            console.error('Error fetching transactions:', err);
        }
    }, []);

    const fetchPlans = useCallback(async () => {
        try {
            const res = await api.get('/admin/plans');
            setPlans(res.data);
        } catch (err) {
            console.error('Error fetching plans:', err);
        }
    }, []);

    const fetchOffers = useCallback(async () => {
        try {
            const res = await api.get('/admin/offers');
            setOffers(res.data);
        } catch (err) {
            console.error('Error fetching offers:', err);
        }
    }, []);

    const fetchAnalytics = useCallback(async () => {
        try {
            const res = await api.get('/admin/analytics?period=30d');
            setAnalytics(res.data);
            setLastUpdated(new Date());
        } catch (err) {
            console.error('Error fetching analytics:', err);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchStats();
        fetchCompanies();
        fetchUsers();
        fetchTransactions();
        fetchPlans();
        fetchOffers();
        fetchAnalytics();
    }, [fetchStats, fetchCompanies, fetchUsers, fetchTransactions, fetchPlans, fetchOffers, fetchAnalytics]);

    // Auto-refresh stats every 5 seconds for "Live" feel
    useEffect(() => {
        if (!autoRefresh) return;

        const interval = setInterval(() => {
            fetchStats();
            // Refresh currently active view data
            if (view === 'companies') fetchCompanies(companyFilter);
            if (view === 'users') fetchUsers();
            if (view === 'transactions') fetchTransactions();
            if (view === 'plans') fetchPlans();
            if (view === 'offers') fetchOffers();
        }, 5000); // 5 seconds interval for live data

        return () => clearInterval(interval);
    }, [autoRefresh, view, companyFilter, fetchStats, fetchCompanies, fetchUsers, fetchTransactions, fetchPlans, fetchOffers]);

    // Added useEffect to handle companyFilter changes triggering fetch
    useEffect(() => {
        fetchCompanies(companyFilter);
    }, [companyFilter, fetchCompanies]);

    // Modal State
    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => { },
        isDanger: false,
        showInput: false,
        inputPlaceholder: '',
        inputValue: '',
        onInputChange: () => { }
    });

    // Helper to close modal
    const closeConfirmModal = () => {
        setConfirmModal(prev => ({ ...prev, isOpen: false, inputValue: '' }));
    };

    // Helper to open confirmation
    const openConfirm = ({ title, message, onConfirm, isDanger = false, showInput = false, inputPlaceholder = '' }) => {
        setConfirmModal({
            isOpen: true,
            title,
            message,
            onConfirm,
            isDanger,
            showInput,
            inputPlaceholder,
            inputValue: '',
            onInputChange: (val) => setConfirmModal(prev => ({ ...prev, inputValue: val })) // Update local state for input
        });
    };

    // Toast helper
    const showToast = (message, type = 'success') => {
        if (type === 'success') toast.success(message);
        else if (type === 'error') toast.error(message);
        else toast(message);
    };

    // Company actions
    const handleApproveCompany = async (id) => {
        try {
            await api.put(`/admin/companies/${id}/approve`);
            fetchCompanies(companyFilter);
            fetchStats();
            setSelectedCompany(null);
            showToast('Company approved successfully!');
        } catch (err) {
            console.error(err);
            showToast('Failed to approve company', 'error');
        }
    };

    // ... wait, I need to make sure I can get the input value.
    // I will add `useRef` for input value coordination.
    const inputValRef = React.useRef('');

    const handleRejectCompanyConfirm = async (id) => {
        const reason = inputValRef.current;
        try {
            await api.put(`/admin/companies/${id}/reject`, { reason });
            fetchCompanies(companyFilter);
            fetchStats();
            setSelectedCompany(null);
            showToast('Company rejected');
        } catch (err) {
            console.error(err);
            showToast('Failed to reject company', 'error');
        }
    };

    const handleDeleteCompany = (id) => {
        openConfirm({
            title: 'Delete Company',
            message: 'Are you sure you want to delete this company? This will also delete all associated plans.',
            isDanger: true,
            onConfirm: async () => {
                try {
                    await api.delete(`/admin/companies/${id}`);
                    fetchCompanies(companyFilter);
                    fetchStats();
                    setSelectedCompany(null);
                    showToast('Company deleted successfully');
                } catch (err) {
                    console.error(err);
                    showToast('Failed to delete company', 'error');
                }
            }
        });
    };

    const handleBlockCompany = async (id, block) => {
        try {
            await api.put(`/admin/companies/${id}/block`, { block });
            fetchCompanies(companyFilter);
            if (selectedCompany && selectedCompany._id === id) {
                const res = await api.get(`/admin/companies/${id}`);
                setSelectedCompany(res.data.company);
            }
            showToast(`Company ${block ? 'blocked' : 'unblocked'} successfully`);
        } catch (err) {
            console.error(err);
            showToast(`Failed to ${block ? 'block' : 'unblock'} company`, 'error');
        }
    };

    const handleToggleCompany = async (id) => {
        try {
            await api.put(`/admin/companies/${id}/toggle`);
            fetchCompanies(companyFilter);
            if (selectedCompany && selectedCompany._id === id) {
                const res = await api.get(`/admin/companies/${id}`);
                setSelectedCompany(res.data.company);
            }
            fetchStats();
            showToast('Company status updated successfully');
        } catch (err) {
            console.error(err);
            showToast('Failed to update company status', 'error');
        }
    };

    const handleRejectCompany = (id) => {
        inputValRef.current = ''; // Reset
        setConfirmModal({
            isOpen: true,
            title: 'Reject Company',
            message: 'Please provide a reason for rejection:',
            isDanger: true,
            showInput: true,
            inputPlaceholder: 'Reason...',
            inputValue: '',
            onInputChange: (val) => {
                inputValRef.current = val;
                setConfirmModal(prev => ({ ...prev, inputValue: val }));
            },
            onConfirm: () => handleRejectCompanyConfirm(id)
        });
    };

    const handleUpdateCommission = async (id, commissionRate) => {
        try {
            await api.put(`/admin/companies/${id}/commission`, { commissionRate });
            fetchCompanies(companyFilter);
            if (selectedCompany && selectedCompany._id === id) {
                const res = await api.get(`/admin/companies/${id}`);
                setSelectedCompany(res.data.company);
            }
            showToast('Commission updated successfully');
        } catch (err) {
            console.error(err);
            showToast('Failed to update commission', 'error');
        }
    };

    const handleViewCompanyDetails = (id) => {
        const company = companies.find(c => c._id === id);
        if (company) setSelectedCompany(company);
    };

    const handleBlockUser = (userId, block) => {
        if (!block) {
            // Unblock - no reason needed
            handleBlockUserConfirm(userId, block, null);
            return;
        }

        inputValRef.current = '';
        setConfirmModal({
            isOpen: true,
            title: 'Block User',
            message: 'Please provide a reason for blocking this user:',
            isDanger: true,
            showInput: true,
            inputPlaceholder: 'Reason...',
            inputValue: '',
            onInputChange: (val) => {
                inputValRef.current = val;
                setConfirmModal(prev => ({ ...prev, inputValue: val }));
            },
            onConfirm: () => handleBlockUserConfirm(userId, block)
        });
    };

    const handleBlockUserConfirm = async (userId, block) => {
        const reason = inputValRef.current;
        try {
            await api.put(`/admin/users/${userId}/block`, { block, reason });
            fetchUsers();
            if (selectedUser && selectedUser._id === userId) {
                const res = await api.get(`/admin/users/${userId}`);
                setSelectedUser(res.data.user);
            }
            showToast(`User ${block ? 'blocked' : 'unblocked'} successfully`);
        } catch (err) {
            console.error(err);
            showToast(`Failed to ${block ? 'block' : 'unblock'} user`, 'error');
        }
    };

    const handleLogout = () => {
        openConfirm({
            title: 'Logout',
            message: 'Are you sure you want to end your session?',
            onConfirm: () => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
                showToast('Logged out successfully');
            }
        });
    };

    // ... Other delete handlers ...
    const handleDeleteUser = (userId) => {
        openConfirm({
            title: 'Delete User',
            message: 'Are you sure you want to delete this user completely?',
            isDanger: true,
            onConfirm: async () => {
                try {
                    await api.delete(`/admin/users/${userId}`);
                    fetchUsers();
                    fetchStats();
                    setSelectedUser(null);
                    showToast('User deleted successfully');
                } catch (err) {
                    console.error(err);
                    showToast('Failed to delete user', 'error');
                }
            }
        });
    };

    const handleViewUserDetails = (id) => {
        const user = users.find(u => u._id === id);
        if (user) setSelectedUser(user);
    };

    const handleApprovePlan = async (id) => {
        try {
            await api.put(`/admin/plans/${id}/approve`);
            fetchPlans();
            fetchStats();
            showToast('Plan approved successfully');
        } catch (err) {
            console.error(err);
            showToast('Failed to approve plan', 'error');
        }
    };

    const handleTogglePlan = async (id) => {
        try {
            await api.put(`/admin/plans/${id}/toggle`);
            fetchPlans();
            showToast('Plan status updated successfully');
        } catch (err) {
            console.error(err);
            showToast('Failed to update plan status', 'error');
        }
    };

    const handleViewPlanDetails = (id) => {
        const plan = plans.find(p => p._id === id);
        if (plan) setSelectedPlan(plan);
    };

    const handleToggleOffer = async (id, isActive) => {
        try {
            await api.put(`/admin/offers/${id}/toggle`, { isActive });
            fetchOffers();
            showToast(`Offer ${isActive ? 'activated' : 'deactivated'} successfully`);
        } catch (err) {
            console.error(err);
            showToast('Failed to update offer status', 'error');
        }
    };

    const handleRejectPlan = (id) => {
        openConfirm({
            title: 'Reject Plan',
            message: 'Are you sure you want to reject and delete this plan?',
            isDanger: true,
            onConfirm: async () => {
                try {
                    await api.put(`/admin/plans/${id}/reject`);
                    fetchPlans();
                    fetchStats();
                    showToast('Plan rejected');
                } catch (err) {
                    console.error(err);
                    showToast('Failed to reject plan', 'error');
                }
            }
        });
    };

    const handleDeletePlan = (id) => {
        openConfirm({
            title: 'Delete Plan',
            message: 'Are you sure you want to delete this plan?',
            isDanger: true,
            onConfirm: async () => {
                try {
                    await api.delete(`/admin/plans/${id}`);
                    fetchPlans();
                    fetchStats();
                    setSelectedPlan(null);
                    showToast('Plan deleted successfully');
                } catch (err) {
                    console.error(err);
                    showToast('Failed to delete plan', 'error');
                }
            }
        });
    };

    const handleDeleteOffer = (id) => {
        openConfirm({
            title: 'Delete Offer',
            message: 'Are you sure you want to delete this offer?',
            isDanger: true,
            onConfirm: async () => {
                try {
                    await api.delete(`/admin/offers/${id}`);
                    fetchOffers();
                    showToast('Offer deleted successfully');
                } catch (err) {
                    console.error(err);
                    showToast('Failed to delete offer', 'error');
                }
            }
        });
    };

    const handleRefresh = () => {
        fetchStats();
        fetchCompanies(companyFilter);
        fetchUsers();
        fetchTransactions();
        fetchPlans();
        fetchOffers();
        fetchAnalytics();
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Header */}
            <header className="md:hidden bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-4 flex items-center justify-between sticky top-0 z-30 shadow-lg">
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all duration-200"
                        aria-label="Toggle menu"
                    >
                        {sidebarOpen ? '✕' : '☰'}
                    </button>
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                            <span className="text-lg">⚡</span>
                        </div>
                        <h1 className="text-lg font-bold">Admin Panel</h1>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                    <div className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                        Admin
                    </div>
                </div>
            </header>

            <div className="flex min-h-screen">
                <AdminSidebar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    view={view}
                    setView={setView}
                    stats={stats}
                    autoRefresh={autoRefresh}
                    setAutoRefresh={setAutoRefresh}
                    handleLogout={handleLogout}
                />

                {/* Main Content */}
                <main className="flex-1 md:ml-64 p-4 md:p-6 overflow-x-hidden pt-8 md:pt-24">
                    <div className="max-w-7xl mx-auto">
                        <AdminDesktopHeader
                            view={view}
                            autoRefresh={autoRefresh}
                            lastUpdated={lastUpdated}
                            onRefresh={handleRefresh}
                        />

                        <AdminContent
                            view={view}
                            stats={stats}
                            companies={companies}
                            users={users}
                            plans={plans}
                            offers={offers}
                            transactions={transactions}
                            analytics={analytics}
                            companyFilter={companyFilter}
                            setCompanyFilter={setCompanyFilter}
                            planFilter={planFilter}
                            setPlanFilter={setPlanFilter}
                            setView={setView}
                            selectedUser={selectedUser}
                            setSelectedUser={setSelectedUser}
                            selectedPlan={selectedPlan}
                            setSelectedPlan={setSelectedPlan}
                            handleApproveCompany={handleApproveCompany}
                            handleRejectCompany={handleRejectCompany}
                            handleBlockCompany={handleBlockCompany}
                            handleToggleCompany={handleToggleCompany}
                            handleViewCompanyDetails={handleViewCompanyDetails}
                            handleDeleteCompany={handleDeleteCompany}
                            handleViewUserDetails={handleViewUserDetails}
                            handleBlockUser={handleBlockUser}
                            handleDeleteUser={handleDeleteUser}
                            handleApprovePlan={handleApprovePlan}
                            handleRejectPlan={handleRejectPlan}
                            handleTogglePlan={handleTogglePlan}
                            handleDeletePlan={handleDeletePlan}
                            handleViewPlanDetails={handleViewPlanDetails}
                            handleToggleOffer={handleToggleOffer}
                            handleDeleteOffer={handleDeleteOffer}
                        />
                    </div>
                </main>
            </div>

            {/* Company Details Modal */}
            {selectedCompany && (
                <CompanyDetailsModal
                    company={selectedCompany}
                    onClose={() => setSelectedCompany(null)}
                    onApprove={handleApproveCompany}
                    onReject={handleRejectCompany}
                    onDelete={handleDeleteCompany}
                    onBlock={handleBlockCompany}
                    onUpdateCommission={handleUpdateCommission}
                />
            )}

            <ConfirmationModal
                isOpen={confirmModal.isOpen}
                onClose={closeConfirmModal}
                onConfirm={confirmModal.onConfirm}
                title={confirmModal.title}
                message={confirmModal.message}
                isDanger={confirmModal.isDanger}
                showInput={confirmModal.showInput}
                inputPlaceholder={confirmModal.inputPlaceholder}
                inputValue={confirmModal.inputValue}
                onInputChange={(val) => confirmModal.onInputChange(val)}
            />
        </div>
    );
};

export default AdminDashboard;
