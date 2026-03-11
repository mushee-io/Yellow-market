// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import './PredictionMarket.sol';

contract MarketFactory {
    address public immutable collateral;
    address[] public allMarkets;

    event MarketCreated(address indexed market, string question, uint64 endTime, address indexed resolver);

    constructor(address _collateral) {
        require(_collateral != address(0), "bad collateral");
        collateral = _collateral;
    }

    function createMarket(string memory question, uint64 endTime, address resolver) external returns (address market) {
        PredictionMarket deployed = new PredictionMarket(collateral, question, endTime, resolver);
        market = address(deployed);
        allMarkets.push(market);
        emit MarketCreated(market, question, endTime, resolver);
    }

    function marketsLength() external view returns (uint256) {
        return allMarkets.length;
    }
}
