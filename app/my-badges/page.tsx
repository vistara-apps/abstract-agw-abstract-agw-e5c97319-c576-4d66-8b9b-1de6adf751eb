'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Header } from '../components/Header';
import { ListBadgeModal } from '../components/ListBadgeModal';
import { UserCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { useOwnedBadges } from '@/lib/hooks/useBadgeContract';

export default function MyBadgesPage() {
  const { address, isConnected } = useAccount();
  const { balance } = useOwnedBadges(address);
  const [selectedBadge, setSelectedBadge] = useState<{ tokenId: bigint; name: string } | null>(null);

  // Mock badges for demonstration
  const myBadges = [
    {
      id: '1',
      tokenId: 1n,
      name: 'Early Adopter',
      description: 'Awarded to the first 1000 users',
      rarity: 'legendary',
      acquired: '2024-01-15',
    },
    {
      id: '2',
      tokenId: 2n,
      name: 'Community Builder',
      description: 'Referred 10+ users',
      rarity: 'common',
      acquired: '2024-02-20',
    },
  ];

  const handleListForSale = (tokenId: bigint, name: string) => {
    setSelectedBadge({ tokenId, name });
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <UserCircleIcon className="h-24 w-24 text-gray-700 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400">Please connect your wallet to view your badges</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">My Badges</h1>
            <p className="text-gray-400">
              Wallet: {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
            {balance !== undefined && (
              <p className="text-sm text-gray-500 mt-1">
                Total Badges: {balance.toString()}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {myBadges.map((badge) => (
            <div
              key={badge.id}
              className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden hover:border-green-500 transition-all"
            >
              <div className="bg-gray-800 p-4 flex items-center justify-center h-48">
                <SparklesIcon className="h-24 w-24 text-green-500" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-2">{badge.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{badge.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Acquired: {badge.acquired}</span>
                  <button
                    onClick={() => handleListForSale(badge.tokenId, badge.name)}
                    className="bg-green-500 text-white px-4 py-1 rounded text-sm hover:bg-green-600 transition-colors"
                  >
                    List for Sale
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-gray-900 rounded-lg border border-gray-800 border-dashed flex items-center justify-center h-full min-h-[300px] hover:border-green-500 transition-all cursor-pointer">
            <div className="text-center p-8">
              <PlusCircleIcon className="h-16 w-16 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-400">Earn more badges by participating in the ecosystem</p>
            </div>
          </div>
        </div>
      </main>

      {selectedBadge && (
        <ListBadgeModal
          isOpen={!!selectedBadge}
          onClose={() => setSelectedBadge(null)}
          tokenId={selectedBadge.tokenId}
          badgeName={selectedBadge.name}
        />
      )}
    </div>
  );
}
