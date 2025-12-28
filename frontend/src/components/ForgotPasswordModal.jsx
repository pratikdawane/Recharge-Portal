import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Key, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import Button from './Button';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState('choice'); // choice, login-email, login-otp, reset-email, reset-otp
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { login } = useAuth(); // We might need to manually set user state if using login-otp manually, or just use the token response
  const navigate = useNavigate();

  const resetState = () => {
    setStep('choice');
    setEmail('');
    setOtp('');
    setNewPassword('');
    setError('');
    setSuccessMsg('');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const sendOTP = async (type) => {
    setLoading(true);
    setError('');
    try {
      await axiosInstance.post('/auth/send-otp', { email, type });
      setSuccessMsg(`OTP sent to ${email}`);
      setStep(type === 'login' ? 'login-otp' : 'reset-otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.post('/auth/login-otp', { email, otp });
      const { user, accessToken, refreshToken } = res.data.data;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      const role = user.role;
      if (role === 'admin') window.location.href = '/admin';
      else if (role === 'employer' || role === 'company') window.location.href = '/company';
      else window.location.href = '/user';

    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setLoading(true);
    setError('');
    try {
      await axiosInstance.post('/auth/reset-password', { email, otp, newPassword });
      setSuccessMsg('Password reset successful! You can now login.');
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-lg text-gray-900">
              {step === 'choice' && 'Forgot Password'}
              {step.includes('login') && 'Login with OTP'}
              {step.includes('reset') && 'Reset Password'}
            </h3>
            <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                {error}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-xl text-sm border border-green-100 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {successMsg}
              </div>
            )}

            {step === 'choice' && (
              <div className="space-y-3">
                <p className="text-gray-500 text-sm mb-4">Choose how you want to recover your account or login.</p>

                <button
                  onClick={() => setStep('login-email')}
                  className="w-full p-4 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 bg-indigo-50/30 hover:bg-indigo-50 transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Login via OTP</p>
                      <p className="text-xs text-gray-500">Get a one-time code to login instantly</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setStep('reset-email')}
                  className="w-full p-4 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 bg-indigo-50/30 hover:bg-indigo-50 transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      <Key className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Reset Password</p>
                      <p className="text-xs text-gray-500">Change your forgotten password</p>
                    </div>
                  </div>
                </button>
              </div>
            )}

            {(step === 'login-email' || step === 'reset-email') && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500">Enter your registered email address.</p>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => sendOTP(step.split('-')[0])}
                  disabled={loading || !email}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
                >
                  {loading ? 'Sending...' : 'Send OTP'}
                </Button>
                <button onClick={() => setStep('choice')} className="w-full text-sm text-gray-500 hover:text-gray-700 font-medium">
                  Go Back
                </button>
              </div>
            )}

            {(step === 'login-otp' || step === 'reset-otp') && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-500">Enter the 6-digit code sent to</p>
                  <p className="font-medium text-gray-900">{email}</p>
                </div>

                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter OTP (e.g. 123456)"
                    maxLength={6}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none tracking-widest font-mono text-lg"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  />
                </div>

                {step === 'reset-otp' && (
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Enter new password"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>
                )}

                <Button
                  onClick={step === 'login-otp' ? handleVerifyLogin : handleResetPassword}
                  disabled={loading || otp.length !== 6 || (step === 'reset-otp' && !newPassword)}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
                >
                  {loading ? 'Verifying...' : (step === 'login-otp' ? 'Verify & Login' : 'Update Password')}
                </Button>

                <button onClick={() => setStep(step.includes('login') ? 'login-email' : 'reset-email')} className="w-full text-sm text-gray-500 hover:text-gray-700 font-medium">
                  Change Email
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ForgotPasswordModal;
