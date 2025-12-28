import React, { useState } from 'react';
import axios from '../api/axiosInstance';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaBuilding, FaCode, FaCheckCircle, FaExclamationCircle, FaEyeSlash, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [companyName, setCompanyName] = useState('');
  const [companyCode, setCompanyCode] = useState('');
  const [loading, setLoading] = useState(false);
   const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { name, email, password, role };
      if (role === 'company') {
        payload.companyName = companyName;
        payload.companyCode = companyCode;
      }
      await axios.post('/auth/register', payload);
      navigate('/login');
      toast.success(`Registration Successful!`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
      toast.error(err?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-50 to-transparent -z-10"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-xl p-8 md:p-10 border border-gray-100 relative z-10 my-4">
        {/* Logo/Header Section */}
        <div className="text-center mb-8">
          {/* <div onClick={() => navigate('/')} className="cursor-pointer inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl shadow-lg shadow-indigo-200 mb-6 text-white text-xl font-bold transition-transform hover:scale-105">
            R
          </div> */}
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2 tracking-tight">Create Account</h1>
          <p className="text-gray-500 font-medium">Join us and start recharging instantly</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 animate-fade-in">
            <FaExclamationCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
           {/* Account Type Selection */}
           <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-3 ml-1">Account Type</label>
            <div className="grid grid-cols-2 gap-4">
              <label 
                className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${role === 'user' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
                onClick={() => setRole('user')}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${role === 'user' ? 'bg-indigo-200 text-indigo-700' : 'bg-gray-100 text-gray-500'}`}>
                   <FaUser size={14} />
                </div>
                <span className="font-bold text-sm">Personal User</span>
                <input type="radio" name="role" value="user" checked={role === 'user'} onChange={() => setRole('user')} className="hidden" />
              </label>

              <label 
                className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${role === 'company' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
                onClick={() => setRole('company')}
              >
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ${role === 'company' ? 'bg-indigo-200 text-indigo-700' : 'bg-gray-100 text-gray-500'}`}>
                   <FaBuilding size={14} />
                </div>
                <span className="font-bold text-sm">Recharge Company</span>
                <input type="radio" name="role" value="company" checked={role === 'company'} onChange={() => setRole('company')} className="hidden" />
              </label>
            </div>
           </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Full Name</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaUser className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all duration-200 font-medium text-gray-700" required />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
             <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaEnvelope className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all duration-200 font-medium text-gray-700" required />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
             <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaLock className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              <input   type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" className="w-full pl-11 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all duration-200 font-medium text-gray-700" required />
               <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer transition-colors"
                >
                  {showPassword ? (
                    <FaEyeSlash className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <FaEye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
            </div>
          </div>

          {role === 'company' && (
            <div className="animate-fade-in space-y-5 pt-2">
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                   <FaBuilding size={16} /> Company Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Company Name</label>
                    <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Techoncy Ltd." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Company Code</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                         <FaCode className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                      </div>
                      <input value={companyCode} onChange={(e) => setCompanyCode(e.target.value)} placeholder="e.g. TCH001" className="w-full pl-11 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none font-medium uppercase" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button disabled={loading} className="w-full py-4 px-4 mt-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2">
            {loading ? (
               <>
               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               <span>Creating Account...</span>
             </>
            ) : (
                <>
                    <FaCheckCircle className="text-indigo-200" /> Create Account
                </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm">
          <span className="text-gray-500 font-medium">Already have an account? </span> 
          <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">Sign In</Link>
        </div>
      </div>
      
       {/* Footer Copyright */}
       {/* <div className="hidden md:block absolute bottom-6 w-full text-center text-sm text-gray-400 font-medium z-10">
        &copy; {new Date().getFullYear()} RechargePortal. All rights reserved.
      </div> */}
    </div>
  );
}
