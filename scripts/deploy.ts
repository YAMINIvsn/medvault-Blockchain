import { ethers } from "hardhat";

async function main() {
  const MedVault = await ethers.getContractFactory("MedVault");
  const medVault = await MedVault.deploy();
  await medVault.deployed();
  console.log("MedVault deployed to:", medVault.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
