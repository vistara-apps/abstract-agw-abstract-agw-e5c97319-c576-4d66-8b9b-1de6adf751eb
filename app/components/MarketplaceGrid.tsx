'use client';

import { useState } from 'react';
import { BadgeCard } from './BadgeCard';
import { MarketplaceFilters } from './MarketplaceFilters';

interface Badge {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  seller: string;
  contractAddress: string;
}

const MOCK_BADGES: Badge[] = [
  {
    id: '1',
    name: 'Early Adopter',
    description: 'Awarded to the first 1000 users on Abstract',
    imageUrl: '/badges/early-adopter.png',
    price: '0.5',
    rarity: 'legendary',
    seller: '0x1234...5678',
    contractAddress: '0xabcd...efgh',
  },
  {
    id: '2',
    name: 'DeFi Master',
    description: 'Completed 100 DeFi transactions',
    imageUrl: '/badges/defi-master.png',
    price: '0.2',
    rarity: 'epic',
    seller: '0x2345...6789',
    contractAddress: '0xbcde...fghi',
  },
  {
    id: '3',
    name: 'NFT Collector',
    description: 'Owns 50+ NFTs across platforms',
    imageUrl: '/badges/nft-collector.png',
    price: '0.1',
    rarity: 'rare',
    seller: '0x3456...7890',
    contractAddress: '0xcdef...ghij',
  },
  {
    id: '4',
    name: 'Community Builder',
    description: 'Referred 10+ users to the platform',
    imageUrl: '/badges/community-builder.png',
    price: '0.05',
    rarity: 'common',
    seller: '0x4567...8901',
    contractAddress: '0xdefg...hijk',
  },
];

export function MarketplaceGrid() {
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const filteredBadges = MOCK_BADGES.filter((badge) => {
    if (selectedRarity !== 'all' && badge.rarity !== selectedRarity) {
      return false;
    }
    if (priceRange === 'low' && parseFloat(badge.price) > 0.1) {
      return false;
    }
    if (priceRange === 'medium' && (parseFloat(badge.price) <= 0.1 || parseFloat(badge.price) > 0.3)) {
      return false;
    }
    if (priceRange === 'high' && parseFloat(badge.price) <= 0.3) {
      return false;
    }
    return true;
  });

  return (
    <section className="bg-black py-12 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Badge Marketplace</h1>
          <p className="text-gray-400">Discover and trade digital badges</p>
        </div>

        <MarketplaceFilters
          selectedRarity={selectedRarity}
          setSelectedRarity={setSelectedRarity}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBadges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>

        {filteredBadges.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No badges found matching your filters</p>
          </div>
        )}
      </div>
    </section>
  );
}
