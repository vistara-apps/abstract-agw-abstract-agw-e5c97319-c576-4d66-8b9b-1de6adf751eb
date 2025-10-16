'use client';

import { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useListItem } from '@/lib/hooks/useMarketplace';
import { useApproveBadge } from '@/lib/hooks/useBadgeContract';
import { CONTRACTS } from '@/lib/contracts';
import { TransactionStatus } from './TransactionStatus';

interface ListBadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokenId: bigint;
  badgeName: string;
}

export function ListBadgeModal({ isOpen, onClose, tokenId, badgeName }: ListBadgeModalProps) {
  const [price, setPrice] = useState('');
  const [step, setStep] = useState<'approve' | 'list'>('approve');
  const [showApprovalStatus, setShowApprovalStatus] = useState(false);
  const [showListStatus, setShowListStatus] = useState(false);

  const {
    approveBadge,
    hash: approvalHash,
    error: approvalError,
    isPending: isApprovePending,
    isConfirming: isApproveConfirming,
    isSuccess: isApproveSuccess,
  } = useApproveBadge();

  const {
    listItem,
    hash: listHash,
    error: listError,
    isPending: isListPending,
    isConfirming: isListConfirming,
    isSuccess: isListSuccess,
  } = useListItem();

  useEffect(() => {
    if (isApproveSuccess) {
      setStep('list');
      setShowApprovalStatus(false);
    }
  }, [isApproveSuccess]);

  useEffect(() => {
    if (isListSuccess) {
      setTimeout(() => {
        setShowListStatus(false);
        onClose();
      }, 2000);
    }
  }, [isListSuccess, onClose]);

  if (!isOpen) return null;

  const handleApprove = () => {
    approveBadge(CONTRACTS.MARKETPLACE, tokenId);
    setShowApprovalStatus(true);
  };

  const handleList = () => {
    if (!price || parseFloat(price) <= 0) {
      alert('Please enter a valid price');
      return;
    }
    listItem(tokenId, price);
    setShowListStatus(true);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-gray-900 rounded-lg border border-gray-800 max-w-md w-full mx-4">
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white">List Badge for Sale</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <p className="text-gray-300 mb-2">
                Badge: <span className="text-white font-semibold">{badgeName}</span>
              </p>
              <p className="text-sm text-gray-500">Token ID: {tokenId.toString()}</p>
            </div>

            {step === 'approve' && (
              <div className="space-y-4">
                <div className="bg-blue-900 bg-opacity-30 border border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-200">
                    First, you need to approve the marketplace contract to manage your badge.
                  </p>
                </div>
                <button
                  onClick={handleApprove}
                  disabled={isApprovePending || isApproveConfirming}
                  className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                >
                  {isApprovePending || isApproveConfirming ? 'Approving...' : 'Approve Marketplace'}
                </button>
              </div>
            )}

            {step === 'list' && (
              <div className="space-y-4">
                <div className="bg-green-900 bg-opacity-30 border border-green-800 rounded-lg p-4 mb-4">
                  <p className="text-sm text-green-200">
                    ✓ Marketplace approved! Now set your listing price.
                  </p>
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">
                    Price (ETH)
                  </label>
                  <input
                    type="number"
                    id="price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.1"
                    step="0.01"
                    min="0"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
                  />
                </div>
                <button
                  onClick={handleList}
                  disabled={isListPending || isListConfirming || !price}
                  className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                >
                  {isListPending || isListConfirming ? 'Listing...' : 'List Badge'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showApprovalStatus && (
        <TransactionStatus
          hash={approvalHash}
          isConfirming={isApproveConfirming}
          isSuccess={isApproveSuccess}
          error={approvalError}
        />
      )}

      {showListStatus && (
        <TransactionStatus
          hash={listHash}
          isConfirming={isListConfirming}
          isSuccess={isListSuccess}
          error={listError}
        />
      )}
    </>
  );
}
