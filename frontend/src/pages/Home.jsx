import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBolt, FaShieldAlt, FaGift, FaMobileAlt, FaWifi, FaTv, FaCreditCard, FaHeadset } from 'react-icons/fa';

export default function Home() {
   const navigate = useNavigate();
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

   return (
      <div className="min-h-screen bg-gray-50 font-sans selection:bg-indigo-100 selection:text-indigo-700">
         {/* Navbar */}
         <nav className="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-center h-20">
                  {/* Logo */}
                  <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                     <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">R</div>
                     <span className="text-xl font-extrabold text-gray-900 tracking-tight">Recharge<span className="text-indigo-600">Portal</span></span>
                  </div>

                  {/* Desktop Nav */}
                  <div className="hidden md:flex items-center space-x-8">
                     <a href="#features" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
                     <a href="#services" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Services</a>

                     <div className="h-6 w-px bg-gray-200 mx-2" />
                     <button onClick={() => navigate('/login')} className="text-sm font-bold text-gray-700 hover:text-indigo-600 px-4 py-2 transition-colors">Login</button>
                     <button onClick={() => navigate('/register')} className="text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-2.5 rounded-full shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5">Get Started</button>
                  </div>

                  {/* Mobile Menu Button */}
                  <button className="md:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-100" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                     {mobileMenuOpen ? '✕' : '☰'}
                  </button>
               </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
               <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-4 flex flex-col space-y-3">
                  <a onClick={() => setMobileMenuOpen(false)} href="#features" className="text-base font-medium text-gray-600 py-2">Features</a>
                  <a onClick={() => setMobileMenuOpen(false)} href="#services" className="text-base font-medium text-gray-600 py-2">Services</a>
                  <hr className="border-gray-100" />
                  <button onClick={() => navigate('/login')} className="text-base font-bold text-gray-700 py-2 text-left">Login</button>
                  <button onClick={() => navigate('/register')} className="text-base font-bold text-white bg-indigo-600 py-3 rounded-xl text-center shadow-md">Get Started</button>
               </div>
            )}
         </nav>

         {/* Hero Section */}
         <section className="relative pt-4 pb-12 lg:pt-20 lg:pb-16 overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-50 to-transparent -z-10" />
            <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute top-40 left-0 w-[400px] h-[400px] bg-blue-200/40 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                  {/* Hero Content */}
                  <div className="text-center lg:text-left">
                     <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wide mb-6 border border-indigo-100">
                        <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                        Fastest Payments India
                     </div>
                     <h1 className="pt-2 text-4xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.08] mb-6 tracking-tight">
                        Recharge & Pay <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">In Seconds</span>
                     </h1>
                     <p className="text-xl text-gray-500 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">Experience the minimal, secure, and lightning-fast way to recharge your mobile, pay bills, and manage expenses. No hidden fees, just rewards.</p>
                     <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <button onClick={() => navigate('/register')} className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                           <FaBolt className="text-yellow-400" /> Quick Recharge
                        </button>
                        <button onClick={() => navigate('/register')} className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                           <FaGift className="text-pink-500" /> View Offers
                        </button>
                     </div>
                     <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium">
                        <div className="flex items-center gap-2"><FaShieldAlt className="text-green-500" /> Bank-grade Security</div>
                        <div className="flex items-center gap-2"><FaHeadset className="text-blue-500" /> 24/7 Support</div>
                     </div>
                  </div>

                  {/* Hero Image / Card */}
                  <div className="relative mx-auto max-w-[500px] perspective-1000">
                     <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 z-10 transform transition-transform hover:scale-[1.02] duration-500">
                        <div className="flex items-center justify-between mb-8">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-md"><FaMobileAlt size={24} /></div>
                              <div>
                                 <h3 className="font-bold text-gray-900">Mobile Recharge</h3>
                                 <p className="text-xs text-gray-500 font-medium">Instant & Secure</p>
                              </div>
                           </div>
                           <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Active</div>
                        </div>

                        <div className="space-y-4">
                           <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Mobile Number</label>
                              <div className="relative">
                                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">+91</span>
                                 <input disabled type="text" value="98765 43210" className="w-full py-3.5 pl-14 pr-4 bg-gray-50 border-transparent rounded-xl font-bold text-gray-700 focus:ring-0" />
                              </div>
                           </div>
                           <div className="grid grid-cols-2 gap-4">
                              <div>
                                 <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Operator</label>
                                 <div className="h-12 w-full bg-gray-50 rounded-xl flex items-center px-4 font-bold text-gray-700">Jio</div>
                              </div>
                              <div>
                                 <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Circle</label>
                                 <div className="h-12 w-full bg-gray-50 rounded-xl flex items-center px-4 font-bold text-gray-700">Mumbai</div>
                              </div>
                           </div>
                           <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-xl text-white shadow-lg relative overflow-hidden group cursor-pointer mt-2">
                              <div className="absolute top-0 right-0 p-4 opacity-10"><FaBolt size={64} /></div>
                              <div className="relative">
                                 <div className="text-xs font-medium text-indigo-100 uppercase mb-1">Recommended Plan</div>
                                 <div className="flex justify-between items-baseline mb-2">
                                    <span className="text-3xl font-bold">₹719</span>
                                    <span className="text-sm bg-white/20 px-2 py-0.5 rounded backdrop-blur-sm">84 Days</span>
                                 </div>
                                 <p className="text-xs text-indigo-100">2GB/Day + Unlimited Calls + 100 SMS/Day</p>
                              </div>
                           </div>

                           <button onClick={() => navigate('/register')} className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:bg-black mt-2">Proceed to Pay</button>
                        </div>
                     </div>

                     <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-100 rounded-2xl -z-10 rotate-12 flex items-center justify-center text-red-500 shadow-sm animate-bounce-slow"><FaGift size={32} /></div>
                     <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-100 rounded-2xl -z-10 -rotate-12 flex items-center justify-center text-green-600 shadow-sm animate-bounce-slow delay-75"><FaShieldAlt size={32} /></div>
                  </div>
               </div>
            </div>
         </section>

         {/* Services Section */}
         <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-4xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Everything you need, in one place</h2>
                  <p className="text-lg text-gray-500">We support all major payment types for your convenience.</p>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                     { icon: <FaMobileAlt />, label: 'Mobile Prepaid', color: 'bg-blue-50 text-blue-600' },
                     { icon: <FaMobileAlt />, label: 'Mobile Postpaid', color: 'bg-indigo-50 text-indigo-600' },
                     { icon: <FaWifi />, label: 'Broadband', color: 'bg-purple-50 text-purple-600' },
                     { icon: <FaTv />, label: 'DTH', color: 'bg-pink-50 text-pink-600' },
                     { icon: <FaBolt />, label: 'Electricity', color: 'bg-yellow-50 text-yellow-600' },
                     { icon: <FaCreditCard />, label: 'Credit Card', color: 'bg-green-50 text-green-600' },
                     { icon: <FaGift />, label: 'Google Play', color: 'bg-orange-50 text-orange-600' },
                     { icon: <FaShieldAlt />, label: 'Insurance', color: 'bg-teal-50 text-teal-600' },
                  ].map((service, idx) => (
                       <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1 flex flex-col items-center text-center">
                          <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}>{service.icon}</div>
                          <h3 className="font-bold text-gray-800 mt-2">{service.label}</h3>
                       </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Features Grid */}
         <section id="features" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
                     <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 text-2xl mb-4 mx-auto"><FaBolt /></div>
                     <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
                     <p className="text-gray-500 leading-relaxed">Our optimized payment gateway ensures your recharge is processed in milliseconds. No waiting, no loading.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
                     <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 text-2xl mb-4 mx-auto"><FaShieldAlt /></div>
                     <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">100% Secure</h3>
                     <p className="text-gray-500 leading-relaxed">Bank-grade encryption and PCI-DSS compliance keeps your financial data safe. We never store your card details.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
                     <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600 text-2xl mb-4 mx-auto"><FaGift /></div>
                     <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Rewards & Cashback</h3>
                     <p className="text-gray-500 leading-relaxed">Earn points on every transaction and redeem them for real value. Exclusive offers from top brands.</p>
                  </div>
               </div>
            </div>
         </section>

         {/* CTA Section */}
         <section className="py-20">
            <div className="max-w-5xl mx-auto px-4">
               <div className="bg-gradient-to-r from-indigo-900 to-violet-900 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl">
                  <div className="relative z-10">
                     <h2 className="text-5xl sm:text-5xl md:text-6xl font-extrabold mb-6">Ready to get started?</h2>
                     <p className="text-indigo-200 text-lg mb-8 max-w-2xl mx-auto">Join thousands of users who trust RechargePortal for their daily payments. Sign up today and get ₹50 cashback.</p>
                     <button onClick={() => navigate('/register')} className="bg-white text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">Create Free Account</button>
                  </div>
                  <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
               </div>
            </div>
         </section>

         {/* Footer */}
         <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="col-span-1 md:col-span-1">
                     <div className="flex items-center gap-2 mb-4 text-white">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">R</div>
                        <span className="font-bold text-xl">RechargePortal</span>
                     </div>
                     <p className="text-sm">Making digital payments simple, secure, and rewarding for everyone.</p>
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-4">Company</h4>
                     <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-4">Support</h4>
                     <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-4">Contact</h4>
                     <ul className="space-y-2 text-sm">
                        <li>support@rechargeportal.com</li>
                        <li>+91 1800-123-4567</li>
                     </ul>
                  </div>
               </div>
               <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">&copy; {new Date().getFullYear()} RechargePortal. All rights reserved.</div>
            </div>
         </footer>
      </div>
   );
}
