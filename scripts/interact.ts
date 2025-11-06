import { ethers } from "hardhat";

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // your local deployed address
  const MedVault = await ethers.getContractFactory("MedVault");
  const medVault = MedVault.attach(contractAddress);

  // Since getRecord requires patient address and recordId, and msg.sender to have access,
  // we simulate uploading a record and then retrieving it.

  // Upload a record
  const txUpload = await medVault.uploadRecord("sampleFileHash123", "https://s3url.com/file");
  await txUpload.wait();

  // After upload, recordCount[msg.sender] increments, so last recordId is 0 (first record)
  const recordId = 0;
  const patientAddress = (await ethers.getSigners())[0].address;

  // Get the record (should be allowed as owner is msg.sender here)
  const record = await medVault.getRecord(patientAddress, recordId);

  console.log("Record fileHash:", record[0]);
  console.log("Record s3Url:", record[1]);
  console.log("Record timestamp:", record[2].toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
