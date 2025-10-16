# BadgeBazaar - Digital Badge Marketplace on Abstract L2

The premier marketplace for buying, selling, and trading digital badges on Abstract L2 with native account abstraction.

## Features

- **Secondary Badge Market**: Buy and sell digital badges with advanced filtering
- **Badge Swaps & Offers**: Direct peer-to-peer badge exchanges
- **Badge Gated Perks**: Unlock exclusive content with specific badges
- **Cross-Platform Profile**: Unified badge portfolio across all dApps
- **Gasless Transactions**: Powered by Abstract Global Wallet (AGW)
- **Social Login**: Email, passkeys, and social accounts support

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Smart Contracts**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS
- **State Management**: React Query

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Global Wallet Integration

BadgeBazaar uses Abstract Global Wallet (AGW) for seamless user onboarding:

- No seed phrases required
- Social login support (Google, Apple, Email)
- Gasless transactions via account abstraction
- Cross-application smart contract wallet
- Designed to scale to 100M+ users

## Network Details

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.abs.xyz/v1
- **Explorer**: https://explorer.abs.xyz

## Project Structure

```
app/
├── components/        # Reusable React components
├── marketplace/       # Marketplace page
├── my-badges/        # User badge collection
├── perks/            # Badge gated perks
├── profile/          # User profile
├── layout.tsx        # Root layout
├── page.tsx          # Home page
├── providers.tsx     # AGW and React Query providers
└── globals.css       # Global styles
```

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
