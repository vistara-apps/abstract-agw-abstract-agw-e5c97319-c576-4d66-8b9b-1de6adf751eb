'use client';

import { useAccount } from 'wagmi';
import { Header } from '../components/Header';
import { WalletInfo } from '../components/WalletInfo';
import { UserCircleIcon, ChartBarIcon, TrophyIcon } from '@heroicons/react/24/outline';
import { useOwnedBadges } from '@/lib/hooks/useBadgeContract';

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const { balance } = useOwnedBadges(address);

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <UserCircleIcon className="h-24 w-24 text-gray-700 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400">Please connect your wallet to view your profile</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Badges', value: balance?.toString() || '0', icon: TrophyIcon },
    { label: 'Total Trades', value: '8', icon: ChartBarIcon },
    { label: 'Reputation Score', value: '850', icon: UserCircleIcon },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="bg-gray-800 p-4 rounded-full">
              <UserCircleIcon className="h-20 w-20 text-green-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Your Profile</h1>
              <p className="text-gray-400 font-mono">
                {address}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <stat.icon className="h-6 w-6 text-green-500" />
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </div>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <WalletInfo />
        </div>

        <div className="bg-gray-900 rounded-lg border border-gray-800 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-gray-800">
              <div>
                <p className="text-white font-medium">Purchased &quot;Early Adopter&quot; Badge</p>
                <p className="text-sm text-gray-500">2 days ago</p>
              </div>
              <span className="text-green-500 font-medium">0.5 ETH</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-gray-800">
              <div>
                <p className="text-white font-medium">Listed &quot;Community Builder&quot; for sale</p>
                <p className="text-sm text-gray-500">5 days ago</p>
              </div>
              <span className="text-blue-500 font-medium">Listed</span>
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-white font-medium">Swapped badges with user 0x1234...5678</p>
                <p className="text-sm text-gray-500">1 week ago</p>
              </div>
              <span className="text-purple-500 font-medium">Swap</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
