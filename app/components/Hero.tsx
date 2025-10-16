'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <section className="bg-gradient-to-b from-gray-900 to-black py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The Premier Digital Badge
            <span className="text-green-500"> Marketplace</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Buy, sell, and trade digital badges as valuable assets. Unlock exclusive perks and showcase your achievements across the web3 ecosystem.
          </p>
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-colors shadow-xl text-lg font-semibold"
          >
            Get Started with Abstract Wallet
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <SparklesIcon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Gasless Transactions</h3>
            <p className="text-gray-400">
              Trade badges without worrying about gas fees. Abstract&apos;s account abstraction makes it seamless.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <ShieldCheckIcon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Secure & Verified</h3>
            <p className="text-gray-400">
              All badges are verified on-chain. Your digital identity is secure and portable across platforms.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
            <BoltIcon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Instant Swaps</h3>
            <p className="text-gray-400">
              Propose direct badge swaps with other users. No intermediaries, just peer-to-peer value exchange.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
