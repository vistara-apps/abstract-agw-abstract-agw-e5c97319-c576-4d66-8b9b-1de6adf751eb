'use client';

import { useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

interface TransactionStatusProps {
  hash?: `0x${string}`;
  isConfirming: boolean;
  isSuccess: boolean;
  error?: Error | null;
  onSuccess?: () => void;
}

export function TransactionStatus({
  hash,
  isConfirming,
  isSuccess,
  error,
  onSuccess,
}: TransactionStatusProps) {
  useEffect(() => {
    if (isSuccess && onSuccess) {
      onSuccess();
    }
  }, [isSuccess, onSuccess]);

  if (!hash && !error) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      {error && (
        <div className="bg-red-900 border border-red-700 rounded-lg p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <XCircleIcon className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-1">Transaction Failed</h3>
              <p className="text-sm text-red-200">{error.message}</p>
            </div>
          </div>
        </div>
      )}

      {hash && isConfirming && (
        <div className="bg-blue-900 border border-blue-700 rounded-lg p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <ArrowPathIcon className="h-6 w-6 text-blue-500 flex-shrink-0 mt-0.5 animate-spin" />
            <div>
              <h3 className="text-white font-semibold mb-1">Transaction Confirming</h3>
              <p className="text-sm text-blue-200">Please wait while your transaction is being confirmed...</p>
              <a
                href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-300 hover:text-blue-100 underline mt-2 inline-block"
              >
                View on Explorer
              </a>
            </div>
          </div>
        </div>
      )}

      {isSuccess && (
        <div className="bg-green-900 border border-green-700 rounded-lg p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-1">Transaction Successful!</h3>
              <p className="text-sm text-green-200">Your transaction has been confirmed.</p>
              {hash && (
                <a
                  href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-300 hover:text-green-100 underline mt-2 inline-block"
                >
                  View on Explorer
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
