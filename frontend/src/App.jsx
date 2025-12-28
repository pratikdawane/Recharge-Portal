
import React, { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';
// import Navbar from './components/Navbar';
import './index.css';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* <Navbar /> */}
      <main className="">
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          <AppRoutes />
        </Suspense>
      </main>
      <Toaster position="top-center" />
    </div>
  );
}
