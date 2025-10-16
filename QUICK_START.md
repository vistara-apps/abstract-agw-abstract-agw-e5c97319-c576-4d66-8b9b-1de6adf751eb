# Quick Start Guide - BadgeBazaar

Get BadgeBazaar running in under 5 minutes!

## Prerequisites

- Node.js 20+
- npm or yarn
- Abstract Testnet ETH (for testing)

## Installation

```bash
# Clone the repository (if needed)
git clone <your-repo-url>
cd badgebazaar-abstract-agw

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Initial Setup

### 1. Connect Wallet

Click "Connect Wallet" in the header to connect your Abstract Global Wallet.

### 2. Get Testnet ETH

Visit the [Abstract Testnet Faucet](https://faucet.testnet.abs.xyz) to get testnet ETH.

### 3. Deploy Contracts (Optional - for development)

If you want to deploy your own contracts:

```bash
# Deploy Badge NFT
forge create contracts/BadgeNFT.sol:BadgeNFT \
  --rpc-url https://api.testnet.abs.xyz \
  --private-key YOUR_PRIVATE_KEY

# Deploy Marketplace (use Badge NFT address)
forge create contracts/Marketplace.sol:Marketplace \
  --rpc-url https://api.testnet.abs.xyz \
  --private-key YOUR_PRIVATE_KEY \
  --constructor-args <BADGE_NFT_ADDRESS>
```

### 4. Update Contract Addresses

Edit `/lib/contracts.ts` with your deployed addresses:

```typescript
export const CONTRACTS = {
  BADGE_NFT: '0xYourBadgeNFTAddress',
  MARKETPLACE: '0xYourMarketplaceAddress',
} as const;
```

## Features to Test

### Buy a Badge
1. Go to "Marketplace"
2. Click "Buy Now" on any badge
3. Confirm transaction
4. Wait for confirmation

### List a Badge for Sale
1. Go to "My Badges"
2. Click "List for Sale"
3. Approve marketplace (first time only)
4. Set price and confirm

### View Your Profile
1. Click your address in the header
2. View your stats and badges
3. See recent activity

## Troubleshooting

### Wallet Won't Connect
- Make sure you're using a supported browser
- Try clearing cache
- Check network is set to Abstract Testnet

### Transaction Fails
- Ensure you have enough ETH
- Check contract addresses are correct
- Verify on [Abstract Explorer](https://explorer.testnet.abs.xyz)

### Build Errors
```bash
# Clean and reinstall
rm -rf node_modules .next
npm install
npm run build
```

## Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Project Structure

```
/app                    # Next.js app directory
  /components           # React components
  /marketplace          # Marketplace page
  /my-badges           # User badges page
  /profile             # User profile
  providers.tsx        # Context providers

/lib                   # Utilities and hooks
  /hooks               # React hooks for contracts
  contracts.ts         # Contract ABIs and addresses
  utils.ts             # Helper functions

/contracts             # Solidity smart contracts
  BadgeNFT.sol        # ERC721 badge contract
  Marketplace.sol     # Marketplace contract
```

## Key Technologies

- **Next.js 15** - React framework
- **Abstract Global Wallet** - Wallet integration
- **wagmi** - React hooks for Ethereum
- **TailwindCSS** - Styling
- **TypeScript** - Type safety

## Documentation

- [Full README](./README.md) - Complete documentation
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to production
- [Implementation Summary](./IMPLEMENTATION_SUMMARY.md) - Technical details

## Support

Need help? Check out:
- [Abstract Docs](https://docs.abs.xyz)
- [wagmi Docs](https://wagmi.sh)
- [GitHub Issues](your-repo-url/issues)

## Next Steps

1. ✅ Connect wallet
2. ✅ Get testnet ETH
3. ✅ Test buying/selling badges
4. Deploy your own contracts
5. Customize the UI
6. Add new features
7. Deploy to production

Happy building! 🚀
