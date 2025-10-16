'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { ShoppingBagIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <ShoppingBagIcon className="h-8 w-8 text-green-500" />
            <span className="text-2xl font-bold text-white">BadgeBazaar</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/marketplace" className="text-gray-300 hover:text-white">
              Marketplace
            </Link>
            <Link href="/my-badges" className="text-gray-300 hover:text-white">
              My Badges
            </Link>
            <Link href="/perks" className="text-gray-300 hover:text-white">
              Perks
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors shadow-lg"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/profile" className="flex items-center gap-2 text-gray-300 hover:text-white">
                  <UserCircleIcon className="h-6 w-6" />
                  <span className="hidden md:inline text-sm">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </Link>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
