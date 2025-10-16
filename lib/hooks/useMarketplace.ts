import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACTS, MARKETPLACE_ABI, Listing } from '../contracts';
import { parseEther } from 'viem';

export function useMarketplaceListing(tokenId: bigint | undefined) {
  const { data, isLoading, error, refetch } = useReadContract({
    address: CONTRACTS.MARKETPLACE as `0x${string}`,
    abi: MARKETPLACE_ABI,
    functionName: 'getListing',
    args: tokenId !== undefined ? [tokenId] : undefined,
    query: {
      enabled: tokenId !== undefined,
    },
  });

  // Cast the data properly - wagmi returns the struct as an array-like object
  const listingData = data as unknown as { price: bigint; seller: string; isActive: boolean } | undefined;
  
  const listing: Listing | null = listingData
    ? {
        tokenId: tokenId!,
        price: listingData.price,
        seller: listingData.seller,
        isActive: listingData.isActive,
      }
    : null;

  return { listing, isLoading, error, refetch };
}

export function useActiveListings() {
  const { data: tokenIds, isLoading, error, refetch } = useReadContract({
    address: CONTRACTS.MARKETPLACE as `0x${string}`,
    abi: MARKETPLACE_ABI,
    functionName: 'getActiveListings',
  });

  return {
    tokenIds: (tokenIds as bigint[]) || [],
    isLoading,
    error,
    refetch,
  };
}

export function useListItem() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const listItem = (tokenId: bigint, priceInEth: string) => {
    const priceInWei = parseEther(priceInEth);
    writeContract({
      address: CONTRACTS.MARKETPLACE as `0x${string}`,
      abi: MARKETPLACE_ABI,
      functionName: 'listItem',
      args: [tokenId, priceInWei],
    });
  };

  return {
    listItem,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}

export function useBuyItem() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const buyItem = (tokenId: bigint, priceInWei: bigint) => {
    writeContract({
      address: CONTRACTS.MARKETPLACE as `0x${string}`,
      abi: MARKETPLACE_ABI,
      functionName: 'buyItem',
      args: [tokenId],
      value: priceInWei,
    });
  };

  return {
    buyItem,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}

export function useCancelListing() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const cancelListing = (tokenId: bigint) => {
    writeContract({
      address: CONTRACTS.MARKETPLACE as `0x${string}`,
      abi: MARKETPLACE_ABI,
      functionName: 'cancelListing',
      args: [tokenId],
    });
  };

  return {
    cancelListing,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}
