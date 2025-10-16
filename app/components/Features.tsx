'use client';

import { 
  ShoppingCartIcon, 
  ArrowsRightLeftIcon, 
  GiftIcon, 
  IdentificationIcon 
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: ShoppingCartIcon,
      title: 'Secondary Badge Market',
      description: 'Discover, buy, and sell digital badges with advanced filtering and pricing tools. Complete your collections or find rare badges.',
    },
    {
      icon: ArrowsRightLeftIcon,
      title: 'Badge Swaps & Offers',
      description: 'Exchange badges directly with other users. Create wishlists and propose swaps without monetary transactions.',
    },
    {
      icon: GiftIcon,
      title: 'Badge Gated Perks',
      description: 'Unlock exclusive content, features, and discounts across dApps by holding specific badges.',
    },
    {
      icon: IdentificationIcon,
      title: 'Cross-Platform Profile',
      description: 'Showcase all your badges from various platforms in one unified, verifiable digital identity.',
    },
  ];

  return (
    <section className="bg-black py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Trade Badges
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            BadgeBazaar provides a complete ecosystem for managing your digital badge portfolio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-green-500 transition-colors"
            >
              <feature.icon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
