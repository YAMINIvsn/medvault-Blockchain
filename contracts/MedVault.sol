// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MedVault {

    struct Record {
        string fileHash;
        string s3Url;
        address owner;
        uint256 timestamp;
        mapping(address => bool) access;
    }

    mapping(address => mapping(uint256 => Record)) private records;
    mapping(address => uint256) public recordCount;

    event RecordUploaded(address indexed patient, uint256 indexed recordId, string fileHash, string s3Url, uint256 timestamp);
    event AccessGranted(address indexed patient, uint256 indexed recordId, address indexed doctor);
    event AccessRevoked(address indexed patient, uint256 indexed recordId, address indexed doctor);
    event RecordAccessed(address indexed patient, uint256 indexed recordId, address indexed doctor, uint256 timestamp);

    modifier onlyOwner(address patient, uint256 recordId) {
        require(records[patient][recordId].owner == msg.sender, "Not owner");
        _;
    }

    function uploadRecord(string calldata fileHash, string calldata s3Url) external {
        uint256 recordId = recordCount[msg.sender]++;
        Record storage rec = records[msg.sender][recordId];
        rec.fileHash = fileHash;
        rec.s3Url = s3Url;
        rec.owner = msg.sender;
        rec.timestamp = block.timestamp;

        emit RecordUploaded(msg.sender, recordId, fileHash, s3Url, block.timestamp);
    }

    function grantAccess(uint256 recordId, address doctor) external onlyOwner(msg.sender, recordId) {
        records[msg.sender][recordId].access[doctor] = true;
        emit AccessGranted(msg.sender, recordId, doctor);
    }

    function revokeAccess(uint256 recordId, address doctor) external onlyOwner(msg.sender, recordId) {
        records[msg.sender][recordId].access[doctor] = false;
        emit AccessRevoked(msg.sender, recordId, doctor);
    }

    function hasAccess(address patient, uint256 recordId, address doctor) public view returns (bool) {
        return records[patient][recordId].access[doctor];
    }

    function getRecord(address patient, uint256 recordId) public returns (string memory, string memory, uint256) {
        require(
            msg.sender == patient || hasAccess(patient, recordId, msg.sender),
            "Access denied"
        );

        emit RecordAccessed(patient, recordId, msg.sender, block.timestamp);

        Record storage rec = records[patient][recordId];
        return (rec.fileHash, rec.s3Url, rec.timestamp);
    }
}
