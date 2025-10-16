'use client';

import { useState } from 'react';
import { parseEther } from 'viem';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { useBuyItem } from '@/lib/hooks/useMarketplace';
import { TransactionStatus } from './TransactionStatus';

interface Badge {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  seller: string;
  contractAddress: string;
  tokenId?: bigint;
}

interface BadgeCardProps {
  badge: Badge;
  onPurchaseSuccess?: () => void;
}

const RARITY_COLORS = {
  common: 'text-gray-400',
  rare: 'text-blue-500',
  epic: 'text-purple-500',
  legendary: 'text-yellow-500',
};

const RARITY_BG = {
  common: 'bg-gray-800',
  rare: 'bg-blue-900',
  epic: 'bg-purple-900',
  legendary: 'bg-yellow-900',
};

export function BadgeCard({ badge, onPurchaseSuccess }: BadgeCardProps) {
  const { buyItem, hash, error, isPending, isConfirming, isSuccess } = useBuyItem();
  const [showStatus, setShowStatus] = useState(false);

  const handlePurchase = async () => {
    try {
      if (!badge.tokenId) {
        console.error('No token ID available');
        return;
      }
      
      const priceInWei = parseEther(badge.price);
      buyItem(badge.tokenId, priceInWei);
      setShowStatus(true);
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  const handleSuccess = () => {
    setTimeout(() => {
      setShowStatus(false);
      onPurchaseSuccess?.();
    }, 3000);
  };

  return (
    <>
      <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden hover:border-green-500 transition-all hover:shadow-xl">
        <div className={`${RARITY_BG[badge.rarity]} p-4 flex items-center justify-center h-48`}>
          <SparklesIcon className={`h-24 w-24 ${RARITY_COLORS[badge.rarity]}`} />
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-white">{badge.name}</h3>
            <span className={`text-xs font-medium px-2 py-1 rounded ${RARITY_COLORS[badge.rarity]} bg-gray-800`}>
              {badge.rarity.toUpperCase()}
            </span>
          </div>

          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {badge.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500">Price</p>
              <p className="text-lg font-bold text-green-500">{badge.price} ETH</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Seller</p>
              <p className="text-sm text-gray-300">{badge.seller}</p>
            </div>
          </div>

          <button
            onClick={handlePurchase}
            disabled={isPending || isConfirming || isSuccess}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
          >
            {isPending || isConfirming ? 'Processing...' : isSuccess ? 'Purchased!' : 'Buy Now'}
          </button>
        </div>
      </div>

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
