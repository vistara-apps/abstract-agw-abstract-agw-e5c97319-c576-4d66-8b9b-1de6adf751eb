# Deployment Guide - BadgeBazaar

This guide walks you through deploying the BadgeBazaar smart contracts and application.

## Prerequisites

- Foundry or Hardhat for smart contract deployment
- Abstract Testnet ETH for gas fees
- Wallet with private key (never commit this!)
- Node.js 20+ and npm

## Step 1: Deploy Smart Contracts

### Deploy Badge NFT Contract

```solidity
// Using Foundry
forge create contracts/BadgeNFT.sol:BadgeNFT \
  --rpc-url https://api.testnet.abs.xyz \
  --private-key YOUR_PRIVATE_KEY

// Or using Hardhat
npx hardhat run scripts/deploy-badge.js --network abstractTestnet
```

**Save the deployed address!** You'll need it for the next step.

### Deploy Marketplace Contract

```solidity
// Using Foundry (replace BADGE_NFT_ADDRESS with your deployed address)
forge create contracts/Marketplace.sol:Marketplace \
  --rpc-url https://api.testnet.abs.xyz \
  --private-key YOUR_PRIVATE_KEY \
  --constructor-args BADGE_NFT_ADDRESS

// Or using Hardhat
npx hardhat run scripts/deploy-marketplace.js --network abstractTestnet
```

## Step 2: Configure Contract Addresses

Update `/lib/contracts.ts` with your deployed addresses:

```typescript
export const CONTRACTS = {
  BADGE_NFT: '0xYourBadgeNFTAddress', // Replace with actual address
  MARKETPLACE: '0xYourMarketplaceAddress', // Replace with actual address
} as const;
```

## Step 3: Set Up Environment Variables

Create a `.env.local` file:

```bash
# Optional: WalletConnect Project ID (for enhanced wallet features)
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id

# Contract addresses (should match contracts.ts)
NEXT_PUBLIC_BADGE_NFT_ADDRESS=0xYourBadgeNFTAddress
NEXT_PUBLIC_MARKETPLACE_ADDRESS=0xYourMarketplaceAddress
```

## Step 4: Test Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Test the Following Features:

1. **Connect Wallet**
   - Click "Connect Wallet" in header
   - Approve Abstract Global Wallet connection

2. **Mint Test Badges** (if you're the owner)
   - Use the mint button or call contract directly
   - Verify badges appear in "My Badges"

3. **List Badge for Sale**
   - Go to "My Badges"
   - Click "List for Sale"
   - Approve marketplace
   - Set price and confirm

4. **Buy Badge**
   - Go to "Marketplace"
   - Click "Buy Now" on a listed badge
   - Confirm transaction

## Step 5: Deploy to Vercel

### Option A: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option B: Using Git Integration

1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Configure environment variables in Vercel:
   - `NEXT_PUBLIC_BADGE_NFT_ADDRESS`
   - `NEXT_PUBLIC_MARKETPLACE_ADDRESS`
4. Deploy automatically on push

## Step 6: Verify Deployment

1. Visit your deployed URL
2. Test wallet connection
3. Verify all features work on testnet
4. Check transaction links to Abstract Explorer

## Production Checklist

Before deploying to mainnet:

- [ ] Smart contracts audited
- [ ] All tests passing
- [ ] Contracts deployed to Abstract Mainnet
- [ ] Contract addresses updated in code
- [ ] Environment variables set correctly
- [ ] Frontend tested thoroughly
- [ ] Error handling verified
- [ ] Transaction gas limits tested
- [ ] Marketplace fees configured (if applicable)
- [ ] Documentation updated

## Monitoring

### Contract Events

Monitor these events on Abstract Explorer:

- `BadgeMinted`: Track new badges
- `ItemListed`: Track new marketplace listings
- `ItemSold`: Track successful sales
- `ListingCancelled`: Track cancelled listings

### Frontend Monitoring

Consider adding:

- Sentry for error tracking
- Analytics for user behavior
- Transaction success/failure metrics
- Wallet connection metrics

## Troubleshooting

### Transactions Failing

1. Check wallet has sufficient ETH
2. Verify contract addresses are correct
3. Check approvals are set correctly
4. Verify on Abstract Explorer

### Wallet Not Connecting

1. Ensure Abstract Global Wallet is configured
2. Check network is set to Abstract Testnet
3. Clear browser cache
4. Try different browser

### Build Errors

1. Run `npm install` to update dependencies
2. Check Node.js version (20+)
3. Verify TypeScript configuration
4. Run `npm run build` locally first

## Maintenance

### Regular Updates

- Keep dependencies updated
- Monitor contract for any issues
- Update contract addresses if needed
- Monitor gas fees and optimize

### Adding New Features

1. Test locally first
2. Deploy to testnet
3. Verify functionality
4. Deploy to production

## Security Notes

- Never commit private keys
- Use environment variables for sensitive data
- Verify all transactions before confirming
- Keep contract ownership secure
- Monitor for unusual activity

## Support

- Abstract Docs: https://docs.abs.xyz
- Abstract Discord: https://discord.gg/abstractchain
- GitHub Issues: [Your Repo]/issues

## Contract Verification

Verify your contracts on Abstract Explorer:

```bash
# Using Foundry
forge verify-contract \
  --chain-id 11124 \
  --num-of-optimizations 200 \
  --compiler-version v0.8.20 \
  CONTRACT_ADDRESS \
  contracts/BadgeNFT.sol:BadgeNFT

# Repeat for Marketplace contract
```

This helps users verify the contract source code matches the deployed bytecode.
