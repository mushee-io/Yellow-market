// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
}

contract PredictionMarket {
    enum Status {
        Active,
        Closed,
        Resolved
    }

    IERC20 public immutable collateral;
    string public question;
    uint64 public endTime;
    address public resolver;
    uint256 public constant MIN_BET = 100_000; // 0.1 USDC

    Status public status;
    bool public outcomeYes;
    uint256 public totalYes;
    uint256 public totalNo;

    mapping(address => uint256) public yesStake;
    mapping(address => uint256) public noStake;
    mapping(address => bool) public claimed;

    modifier onlyResolver() {
        require(msg.sender == resolver, "not resolver");
        _;
    }

    modifier onlyActive() {
        require(status == Status.Active, "market not active");
        require(block.timestamp < endTime, "market expired");
        _;
    }

    constructor(address _collateral, string memory _question, uint64 _endTime, address _resolver) {
        require(_collateral != address(0), "bad collateral");
        require(_resolver != address(0), "bad resolver");
        require(_endTime > block.timestamp, "bad end time");

        collateral = IERC20(_collateral);
        question = _question;
        endTime = _endTime;
        resolver = _resolver;
        status = Status.Active;
    }

    function buyYes(uint256 amount) external onlyActive {
        require(amount >= MIN_BET, "bet too small");
        require(collateral.transferFrom(msg.sender, address(this), amount), "transfer failed");
        yesStake[msg.sender] += amount;
        totalYes += amount;
    }

    function buyNo(uint256 amount) external onlyActive {
        require(amount >= MIN_BET, "bet too small");
        require(collateral.transferFrom(msg.sender, address(this), amount), "transfer failed");
        noStake[msg.sender] += amount;
        totalNo += amount;
    }

    function close() external onlyResolver {
        require(status == Status.Active, "not active");
        require(block.timestamp >= endTime, "too early");
        status = Status.Closed;
    }

    function resolve(bool _outcomeYes) external onlyResolver {
        require(status == Status.Closed, "not closed");
        status = Status.Resolved;
        outcomeYes = _outcomeYes;
    }

    function claim() external {
        require(status == Status.Resolved, "not resolved");
        require(!claimed[msg.sender], "already claimed");

        uint256 winnerStake = outcomeYes ? yesStake[msg.sender] : noStake[msg.sender];
        require(winnerStake > 0, "no winnings");

        uint256 winnerPool = outcomeYes ? totalYes : totalNo;
        uint256 loserPool = outcomeYes ? totalNo : totalYes;
        uint256 payout = winnerStake + ((winnerStake * loserPool) / winnerPool);

        claimed[msg.sender] = true;
        require(collateral.transfer(msg.sender, payout), "claim transfer failed");
    }
}
