import React from 'react';

const CompanyDetailsModal = ({ company, onClose, onApprove, onReject, onDelete, onBlock, onUpdateCommission }) => {
  const [commissionRate, setCommissionRate] = React.useState(company?.commissionRate || 0);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);

  if (!company) return null;

  const handleCommissionUpdate = () => {
    if (commissionRate >= 0 && commissionRate <= 100) {
      onUpdateCommission(company._id, commissionRate);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-3xl">🏢</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{company.name}</h2>
                <p className="text-indigo-100">Code: {company.code}</p>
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
          {/* Status Section */}
          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold mb-3">Status & Controls</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approval Status</p>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  company.approvalStatus === 'approved' ? 'bg-green-100 text-green-800' :
                  company.approvalStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {company.approvalStatus.charAt(0).toUpperCase() + company.approvalStatus.slice(1)}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Block Status</p>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  company.isBlocked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  {company.isBlocked ? 'Blocked' : 'Active'}
                </span>
              </div>
            </div>
          </div>

          {/* Company Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Contact Email</p>
              <p className="font-medium">{company.contactEmail || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Contact Phone</p>
              <p className="font-medium">{company.contactPhone || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">GST Number</p>
              <p className="font-medium">{company.gstNumber || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Created At</p>
              <p className="font-medium">{new Date(company.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Address */}
          {company.address && (
            <div>
              <p className="text-sm text-gray-600 mb-1">Address</p>
              <p className="font-medium">{company.address}</p>
            </div>
          )}

          {/* Description */}
          {company.description && (
            <div>
              <p className="text-sm text-gray-600 mb-1">Description</p>
              <p className="font-medium">{company.description}</p>
            </div>
          )}

          {/* Commission Rate */}
          <div className="bg-blue-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold mb-3">Commission Settings</h3>
            <div className="flex items-center space-x-3">
              <div className="flex-1">
                <label className="text-sm text-gray-600 mb-1 block">Commission Rate (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={commissionRate}
                  onChange={(e) => setCommissionRate(parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={handleCommissionUpdate}
                className="mt-6 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
              >
                Update
              </button>
            </div>
          </div>

          {/* Approval History */}
          {company.approvedAt && (
            <div className="bg-green-50 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-green-800">Approval Details</h3>
              <p className="text-sm text-green-700">
                Approved on {new Date(company.approvedAt).toLocaleString()}
                {company.approvedBy && ` by ${company.approvedBy.name}`}
              </p>
            </div>
          )}

          {company.rejectedAt && (
            <div className="bg-red-50 p-4 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-red-800">Rejection Details</h3>
              <p className="text-sm text-red-700">
                Rejected on {new Date(company.rejectedAt).toLocaleString()}
                {company.rejectedBy && ` by ${company.rejectedBy.name}`}
              </p>
              {company.rejectionReason && (
                <p className="text-sm text-red-700 mt-1">Reason: {company.rejectionReason}</p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t">
            {company.approvalStatus === 'pending' && (
              <>
                <button
                  onClick={() => onApprove(company._id)}
                  className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <span>✓</span>
                  <span>Approve Company</span>
                </button>
                <button
                  onClick={() => onReject(company._id)}
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <span>✗</span>
                  <span>Reject Company</span>
                </button>
              </>
            )}
            
            <button
              onClick={() => onBlock(company._id, !company.isBlocked)}
              className={`px-6 py-2.5 ${company.isBlocked ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'} text-white rounded-lg font-medium transition-colors`}
            >
              {company.isBlocked ? 'Unblock Company' : 'Block Company'}
            </button>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <span>🗑️</span>
                <span>Delete Company</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-lg">
                <span className="text-red-800 font-medium">Confirm delete?</span>
                <button
                  onClick={() => {
                    onDelete(company._id);
                    setShowDeleteConfirm(false);
                  }}
                  className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm"
                >
                  Yes, Delete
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

export default CompanyDetailsModal;
