# BadgeBazaar - Digital Badge Marketplace on Abstract L2

A decentralized marketplace for buying, selling, and trading digital badges (NFTs) built on Abstract L2 with Abstract Global Wallet integration.

## Features

### ✅ Implemented Onchain Functionality

- **Wallet Integration**: Full Abstract Global Wallet (AGW) integration with wagmi
- **Badge Purchases**: Buy badges directly from the marketplace with ETH
- **List Badges**: List your owned badges for sale on the marketplace
- **Approval Flow**: Two-step approval process for marketplace listings
- **Transaction Tracking**: Real-time transaction status with explorer links
- **Badge Ownership**: View all your owned badges
- **Marketplace Listings**: Browse active listings on the marketplace
- **Wallet Information**: View wallet address and balance

### Smart Contract Integration

The app integrates with two main contracts:

1. **Badge NFT Contract (ERC721)**
   - Mint new badges
   - Transfer badges
   - Approve marketplace
   - Query owned badges

2. **Marketplace Contract**
   - List badges for sale
   - Buy badges
   - Cancel listings
   - Query active listings

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: TailwindCSS
- **Blockchain**: Abstract L2 (Testnet)
- **Wallet**: Abstract Global Wallet (@abstract-foundation/agw-react)
- **Web3 Library**: wagmi, viem
- **State Management**: @tanstack/react-query

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Usage

### Connecting Wallet

1. Click "Connect Wallet" in the header
2. Follow the Abstract Global Wallet prompts
3. Your wallet address will appear in the header

### Buying Badges

1. Navigate to the Marketplace
2. Browse available badges
3. Click "Buy Now" on any badge
4. Approve the transaction in your wallet
5. Wait for confirmation

### Listing Badges for Sale

1. Go to "My Badges"
2. Click "List for Sale" on any badge
3. **Step 1**: Approve the marketplace contract
4. **Step 2**: Set your price and confirm listing
5. Your badge will appear in the marketplace

### Viewing Your Profile

1. Click your address in the header or navigate to Profile
2. View your wallet stats, balance, and recent activity

## Smart Contract Configuration

Contract addresses are configured in `/lib/contracts.ts`:

```typescript
export const CONTRACTS = {
  BADGE_NFT: '0x1234567890123456789012345678901234567890',
  MARKETPLACE: '0x2345678901234567890123456789012345678901',
}
```

**Note**: Replace these with your actual deployed contract addresses.

## Project Structure

```
/app
  /components
    - BadgeCard.tsx          # Individual badge display with buy button
    - Header.tsx             # Navigation and wallet connection
    - ListBadgeModal.tsx     # Modal for listing badges
    - TransactionStatus.tsx  # Transaction feedback UI
    - WalletInfo.tsx         # Wallet information display
    - MarketplaceGrid.tsx    # Grid of marketplace listings
    - MintBadgeButton.tsx    # Button to mint new badges
  /marketplace              # Marketplace page
  /my-badges               # User's badge collection
  /profile                 # User profile page
  - providers.tsx          # AGW and React Query providers
  - layout.tsx             # Root layout

/lib
  - contracts.ts           # Contract addresses and ABIs
  /hooks
    - useBadgeContract.ts  # Hooks for NFT contract interactions
    - useMarketplace.ts    # Hooks for marketplace interactions
```

## Key Components

### Transaction Flow

All transactions follow this pattern:

1. User initiates action (buy, list, mint)
2. Transaction is sent to the blockchain
3. Loading state shows "Processing..."
4. User sees real-time status updates
5. Success/error notification appears
6. UI updates to reflect new state

### Marketplace Hooks

```typescript
// Buy a badge
const { buyItem, isPending, isConfirming, isSuccess } = useBuyItem();
buyItem(tokenId, priceInWei);

// List a badge
const { listItem } = useListItem();
listItem(tokenId, priceInEth);

// Get active listings
const { tokenIds } = useActiveListings();
```

### Badge Hooks

```typescript
// Get owned badges
const { balance, tokenIds } = useOwnedBadges(address);

// Mint a badge
const { mintBadge } = useMintBadge();
mintBadge(address, metadataUri);

// Approve marketplace
const { approveBadge } = useApproveBadge();
approveBadge(marketplaceAddress, tokenId);
```

## Development Notes

### Testing Transactions

When testing on Abstract Testnet:

1. Make sure you have testnet ETH
2. Ensure contracts are deployed to Abstract Testnet
3. Update contract addresses in `/lib/contracts.ts`
4. Check transaction status on [Abstract Explorer](https://explorer.testnet.abs.xyz)

### Adding New Features

To add new onchain functionality:

1. Add the function to the appropriate ABI in `/lib/contracts.ts`
2. Create a hook in `/lib/hooks/`
3. Use the hook in your component
4. Add transaction status feedback

## Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

Deploy to Vercel or your preferred hosting platform.

## Contract Deployment

To deploy the smart contracts:

1. Deploy Badge NFT contract (ERC721)
2. Deploy Marketplace contract with NFT address
3. Update addresses in `/lib/contracts.ts`
4. Test all functionality on testnet before mainnet

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT

## Links

- [Abstract Global Wallet Docs](https://docs.abs.xyz)
- [Abstract L2 Testnet](https://testnet.abs.xyz)
- [wagmi Docs](https://wagmi.sh)
- [Deployed App](https://app-adf751eb-s3id.vercel.app)
