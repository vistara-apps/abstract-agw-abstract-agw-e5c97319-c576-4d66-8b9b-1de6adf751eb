// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title Marketplace
 * @dev Simple NFT marketplace for buying and selling badges
 */
contract Marketplace is ReentrancyGuard {
    struct Listing {
        uint256 price;
        address seller;
        bool isActive;
    }

    IERC721 public immutable nftContract;
    mapping(uint256 => Listing) public listings;
    uint256[] private activeListingIds;
    mapping(uint256 => uint256) private listingIdToIndex;

    event ItemListed(uint256 indexed tokenId, uint256 price, address indexed seller);
    event ItemSold(uint256 indexed tokenId, uint256 price, address indexed seller, address indexed buyer);
    event ListingCancelled(uint256 indexed tokenId, address indexed seller);

    constructor(address _nftContract) {
        nftContract = IERC721(_nftContract);
    }

    /**
     * @dev List an NFT for sale
     * @param tokenId The token ID to list
     * @param price The price in wei
     */
    function listItem(uint256 tokenId, uint256 price) external {
        require(nftContract.ownerOf(tokenId) == msg.sender, "Not the owner");
        require(price > 0, "Price must be greater than 0");
        require(
            nftContract.getApproved(tokenId) == address(this) ||
            nftContract.isApprovedForAll(msg.sender, address(this)),
            "Marketplace not approved"
        );

        listings[tokenId] = Listing({
            price: price,
            seller: msg.sender,
            isActive: true
        });

        activeListingIds.push(tokenId);
        listingIdToIndex[tokenId] = activeListingIds.length - 1;

        emit ItemListed(tokenId, price, msg.sender);
    }

    /**
     * @dev Buy a listed NFT
     * @param tokenId The token ID to buy
     */
    function buyItem(uint256 tokenId) external payable nonReentrant {
        Listing memory listing = listings[tokenId];
        require(listing.isActive, "Item not listed");
        require(msg.value >= listing.price, "Insufficient payment");

        listings[tokenId].isActive = false;
        _removeFromActiveListings(tokenId);

        nftContract.safeTransferFrom(listing.seller, msg.sender, tokenId);
        
        (bool success, ) = listing.seller.call{value: listing.price}("");
        require(success, "Transfer failed");

        if (msg.value > listing.price) {
            (bool refundSuccess, ) = msg.sender.call{value: msg.value - listing.price}("");
            require(refundSuccess, "Refund failed");
        }

        emit ItemSold(tokenId, listing.price, listing.seller, msg.sender);
    }

    /**
     * @dev Cancel a listing
     * @param tokenId The token ID to cancel
     */
    function cancelListing(uint256 tokenId) external {
        Listing memory listing = listings[tokenId];
        require(listing.seller == msg.sender, "Not the seller");
        require(listing.isActive, "Item not listed");

        listings[tokenId].isActive = false;
        _removeFromActiveListings(tokenId);

        emit ListingCancelled(tokenId, msg.sender);
    }

    /**
     * @dev Get listing details
     * @param tokenId The token ID
     */
    function getListing(uint256 tokenId) external view returns (Listing memory) {
        return listings[tokenId];
    }

    /**
     * @dev Get all active listings
     */
    function getActiveListings() external view returns (uint256[] memory) {
        return activeListingIds;
    }

    /**
     * @dev Remove a token from active listings array
     */
    function _removeFromActiveListings(uint256 tokenId) private {
        uint256 index = listingIdToIndex[tokenId];
        uint256 lastIndex = activeListingIds.length - 1;

        if (index != lastIndex) {
            uint256 lastTokenId = activeListingIds[lastIndex];
            activeListingIds[index] = lastTokenId;
            listingIdToIndex[lastTokenId] = index;
        }

        activeListingIds.pop();
        delete listingIdToIndex[tokenId];
    }
}
