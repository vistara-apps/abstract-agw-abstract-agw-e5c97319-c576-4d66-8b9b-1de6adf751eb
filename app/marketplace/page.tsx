'use client';

import { Header } from '../components/Header';
import { MarketplaceGrid } from '../components/MarketplaceGrid';

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <MarketplaceGrid />
    </div>
  );
}
