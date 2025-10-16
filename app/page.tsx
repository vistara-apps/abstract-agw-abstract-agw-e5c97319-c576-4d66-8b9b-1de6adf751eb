'use client';

import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarketplaceGrid } from './components/MarketplaceGrid';
import { Features } from './components/Features';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        {!isConnected ? (
          <>
            <Hero />
            <Features />
          </>
        ) : (
          <MarketplaceGrid />
        )}
      </main>
    </div>
  );
}
