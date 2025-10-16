'use client';

import { useAccount } from 'wagmi';
import { Header } from '../components/Header';
import { GiftIcon, LockClosedIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function PerksPage() {
  const { isConnected } = useAccount();

  const perks = [
    {
      id: '1',
      title: 'Premium Trading Fee Discount',
      description: '50% off all trading fees for 30 days',
      requiredBadge: 'Early Adopter',
      unlocked: true,
      icon: GiftIcon,
    },
    {
      id: '2',
      title: 'Exclusive Discord Channel',
      description: 'Access to VIP community discussions',
      requiredBadge: 'Community Builder',
      unlocked: true,
      icon: CheckCircleIcon,
    },
    {
      id: '3',
      title: 'Priority Support',
      description: '24/7 dedicated support team access',
      requiredBadge: 'DeFi Master',
      unlocked: false,
      icon: LockClosedIcon,
    },
    {
      id: '4',
      title: 'Early Access to New Features',
      description: 'Be the first to try new marketplace features',
      requiredBadge: 'NFT Collector',
      unlocked: false,
      icon: LockClosedIcon,
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Badge Gated Perks</h1>
          <p className="text-gray-400">
            Unlock exclusive benefits by holding specific badges
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {perks.map((perk) => (
            <div
              key={perk.id}
              className={`bg-gray-900 rounded-lg border p-6 ${
                perk.unlocked ? 'border-green-500' : 'border-gray-800'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg ${
                    perk.unlocked ? 'bg-green-900' : 'bg-gray-800'
                  }`}
                >
                  <perk.icon
                    className={`h-8 w-8 ${
                      perk.unlocked ? 'text-green-500' : 'text-gray-500'
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-white">
                      {perk.title}
                    </h3>
                    {perk.unlocked && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                        UNLOCKED
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 mb-4">{perk.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Required Badge:</span>
                    <span className="text-sm text-green-500 font-medium">
                      {perk.requiredBadge}
                    </span>
                  </div>
                  {!perk.unlocked && isConnected && (
                    <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm">
                      Get Badge
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
