import React, { useState } from 'react';

const UserDetailsModal = ({ user, onClose, onBlock, onDelete }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-3xl">👤</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-purple-100">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <span className="text-2xl">✕</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Banner */}
          <div className={`p-4 rounded-xl flex items-center justify-between ${
            user.status === 'active' ? 'bg-green-50 text-green-800 border border-green-100' :
            user.status === 'blocked' ? 'bg-red-50 text-red-800 border border-red-100' :
            'bg-gray-50 text-gray-800 border border-gray-100'
          }`}>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">
                {user.status === 'active' ? '✅' : user.status === 'blocked' ? '🚫' : '⚠️'}
              </span>
              <div>
                <p className="font-bold uppercase tracking-wider text-xs">Current Status</p>
                <p className="font-semibold capitalize">{user.status}</p>
              </div>
            </div>
            {user.isBlocked && (
               <div className="text-right text-sm">
                  <p>Blocked By: {user.blockedBy?.name || 'Admin'}</p>
                  <p className="text-xs mt-1">Reason: {user.blockReason}</p>
               </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-6">
             <div>
                <p className="text-sm text-gray-500 mb-1">User ID</p>
                <p className="font-mono text-sm bg-gray-50 p-2 rounded border border-gray-100">{user._id}</p>
             </div>
             <div>
                <p className="text-sm text-gray-500 mb-1">Role</p>
                <p className="font-medium capitalize">{user.role}</p>
             </div>
             <div>
                <p className="text-sm text-gray-500 mb-1">Created At</p>
                <p className="font-medium">{new Date(user.createdAt).toLocaleString()}</p>
             </div>
             <div>
                <p className="text-sm text-gray-500 mb-1">Last Updated</p>
                <p className="font-medium">{new Date(user.updatedAt).toLocaleString()}</p>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-6 border-t mt-6">
            <button
               onClick={() => onBlock(user._id, !user.isBlocked)}
               className={`flex-1 py-2.5 rounded-lg font-medium transition-colors text-white ${
                  user.isBlocked 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-orange-600 hover:bg-orange-700'
               }`}
            >
               {user.isBlocked ? 'Unblock User' : 'Block User'}
            </button>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <span>🗑️</span>
                <span>Delete User</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-lg flex-1 justify-center">
                <span className="text-red-800 font-medium whitespace-nowrap">Confirm delete?</span>
                <button
                  onClick={() => {
                    onDelete(user._id);
                    setShowDeleteConfirm(false);
                  }}
                  className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm"
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-md text-sm"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsModal;
