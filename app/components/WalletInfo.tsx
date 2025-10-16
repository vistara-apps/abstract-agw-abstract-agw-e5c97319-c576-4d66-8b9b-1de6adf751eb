'use client';

import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';

export function WalletInfo() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  if (!isConnected || !address) return null;

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Wallet Information</h3>
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-500">Address</p>
          <p className="text-white font-mono text-sm break-all">{address}</p>
        </div>
        {balance && (
          <div>
            <p className="text-sm text-gray-500">Balance</p>
            <p className="text-white font-semibold">
              {parseFloat(formatEther(balance.value)).toFixed(4)} {balance.symbol}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
