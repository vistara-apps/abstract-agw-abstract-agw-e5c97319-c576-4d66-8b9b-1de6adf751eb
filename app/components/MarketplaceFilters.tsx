'use client';

import { FunnelIcon } from '@heroicons/react/24/outline';

interface MarketplaceFiltersProps {
  selectedRarity: string;
  setSelectedRarity: (rarity: string) => void;
  priceRange: string;
  setPriceRange: (range: string) => void;
}

export function MarketplaceFilters({
  selectedRarity,
  setSelectedRarity,
  priceRange,
  setPriceRange,
}: MarketplaceFiltersProps) {
  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <FunnelIcon className="h-5 w-5 text-green-500" />
        <h2 className="text-lg font-semibold text-white">Filters</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Rarity
          </label>
          <select
            value={selectedRarity}
            onChange={(e) => setSelectedRarity(e.target.value)}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Rarities</option>
            <option value="common">Common</option>
            <option value="rare">Rare</option>
            <option value="epic">Epic</option>
            <option value="legendary">Legendary</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Price Range
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Prices</option>
            <option value="low">Under 0.1 ETH</option>
            <option value="medium">0.1 - 0.3 ETH</option>
            <option value="high">Over 0.3 ETH</option>
          </select>
        </div>
      </div>
    </div>
  );
}
