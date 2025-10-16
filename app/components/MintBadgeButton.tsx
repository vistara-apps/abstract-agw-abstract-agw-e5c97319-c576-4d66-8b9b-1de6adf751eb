'use client';

import { useState } from 'react';
import { PlusCircleIcon } from '@heroicons/react/24/outline';
import { useAccount } from 'wagmi';
import { useMintBadge } from '@/lib/hooks/useBadgeContract';
import { TransactionStatus } from './TransactionStatus';

export function MintBadgeButton() {
  const { address } = useAccount();
  const { mintBadge, hash, error, isPending, isConfirming, isSuccess } = useMintBadge();
  const [showStatus, setShowStatus] = useState(false);

  const handleMint = () => {
    if (!address) return;
    
    // Example metadata URI - in production, this would be uploaded to IPFS
    const metadataUri = 'ipfs://QmExample/metadata.json';
    mintBadge(address, metadataUri);
    setShowStatus(true);
  };

  const handleSuccess = () => {
    setTimeout(() => {
      setShowStatus(false);
    }, 3000);
  };

  return (
    <>
      <button
        onClick={handleMint}
        disabled={isPending || isConfirming || !address}
        className="flex items-center gap-2 bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
      >
        <PlusCircleIcon className="h-5 w-5" />
        {isPending || isConfirming ? 'Minting...' : 'Mint New Badge'}
      </button>

      {showStatus && (
        <TransactionStatus
          hash={hash}
          isConfirming={isConfirming}
          isSuccess={isSuccess}
          error={error}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
}
