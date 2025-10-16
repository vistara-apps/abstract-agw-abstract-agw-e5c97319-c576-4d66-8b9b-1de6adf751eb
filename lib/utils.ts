import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function shortenAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getRarityColor(rarity: string): string {
  const colors: Record<string, string> = {
    common: 'text-gray-400',
    rare: 'text-blue-500',
    epic: 'text-purple-500',
    legendary: 'text-yellow-500',
  };
  return colors[rarity.toLowerCase()] || 'text-gray-400';
}

export function getRarityBg(rarity: string): string {
  const backgrounds: Record<string, string> = {
    common: 'bg-gray-800',
    rare: 'bg-blue-900',
    epic: 'bg-purple-900',
    legendary: 'bg-yellow-900',
  };
  return backgrounds[rarity.toLowerCase()] || 'bg-gray-800';
}
