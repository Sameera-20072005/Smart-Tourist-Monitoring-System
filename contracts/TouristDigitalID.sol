// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TouristDigitalID {
    mapping(address => bytes32) public idHashes;
    event TouristRegistered(address indexed wallet, bytes32 idHash);

    function registerTourist(bytes32 idHash) external {
        require(idHash != bytes32(0), "Invalid hash");
        idHashes[msg.sender] = idHash;
        emit TouristRegistered(msg.sender, idHash);
    }

    function verifyTourist(address user, bytes32 suppliedHash) external view returns (bool) {
        return idHashes[user] == suppliedHash && suppliedHash != bytes32(0);
    }
}
