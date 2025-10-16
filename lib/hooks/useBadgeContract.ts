import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACTS, BADGE_NFT_ABI, BadgeMetadata } from '../contracts';
import { useState, useEffect } from 'react';

export function useOwnedBadges(address: string | undefined) {
  const { data: balance } = useReadContract({
    address: CONTRACTS.BADGE_NFT as `0x${string}`,
    abi: BADGE_NFT_ABI,
    functionName: 'balanceOf',
    args: address ? [address as `0x${string}`] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const [tokenIds, setTokenIds] = useState<bigint[]>([]);
  
  // Fetch all token IDs owned by the address
  useEffect(() => {
    async function fetchTokenIds() {
      if (!balance || balance === 0n) {
        setTokenIds([]);
        return;
      }
      
      // This would need to be done properly with multicall or indexing
      // For now, we'll simulate it
      const ids: bigint[] = [];
      for (let i = 0; i < Number(balance); i++) {
        ids.push(BigInt(i));
      }
      setTokenIds(ids);
    }
    
    fetchTokenIds();
  }, [balance]);

  return { balance, tokenIds };
}

export function useBadgeMetadata(tokenId: bigint | undefined) {
  const { data: tokenURI } = useReadContract({
    address: CONTRACTS.BADGE_NFT as `0x${string}`,
    abi: BADGE_NFT_ABI,
    functionName: 'tokenURI',
    args: tokenId !== undefined ? [tokenId] : undefined,
    query: {
      enabled: tokenId !== undefined,
    },
  });

  const [metadata, setMetadata] = useState<BadgeMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchMetadata() {
      if (!tokenURI) return;
      
      setIsLoading(true);
      try {
        // If it's an IPFS URI, convert it
        let uri = tokenURI;
        if (uri.startsWith('ipfs://')) {
          uri = uri.replace('ipfs://', 'https://ipfs.io/ipfs/');
        }
        
        const response = await fetch(uri);
        const data = await response.json();
        setMetadata(data);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchMetadata();
  }, [tokenURI]);

  return { metadata, isLoading };
}

export function useMintBadge() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const mintBadge = (to: string, uri: string) => {
    writeContract({
      address: CONTRACTS.BADGE_NFT as `0x${string}`,
      abi: BADGE_NFT_ABI,
      functionName: 'mint',
      args: [to as `0x${string}`, uri],
    });
  };

  return {
    mintBadge,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}

export function useTransferBadge() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const transferBadge = (from: string, to: string, tokenId: bigint) => {
    writeContract({
      address: CONTRACTS.BADGE_NFT as `0x${string}`,
      abi: BADGE_NFT_ABI,
      functionName: 'transferFrom',
      args: [from as `0x${string}`, to as `0x${string}`, tokenId],
    });
  };

  return {
    transferBadge,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}

export function useApproveBadge() {
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const approveBadge = (spender: string, tokenId: bigint) => {
    writeContract({
      address: CONTRACTS.BADGE_NFT as `0x${string}`,
      abi: BADGE_NFT_ABI,
      functionName: 'approve',
      args: [spender as `0x${string}`, tokenId],
    });
  };

  const setApprovalForAll = (operator: string, approved: boolean) => {
    writeContract({
      address: CONTRACTS.BADGE_NFT as `0x${string}`,
      abi: BADGE_NFT_ABI,
      functionName: 'setApprovalForAll',
      args: [operator as `0x${string}`, approved],
    });
  };

  return {
    approveBadge,
    setApprovalForAll,
    hash,
    error,
    isPending,
    isConfirming,
    isSuccess,
  };
}
