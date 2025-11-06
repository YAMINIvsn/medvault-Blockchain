import { expect } from "chai";
import { ethers } from "hardhat";

describe("MedVault contract", function () {
  it("Uploads and retrieves a record correctly", async function () {
    const [owner, other] = await ethers.getSigners();
    const MedVault = await ethers.getContractFactory("MedVault");
    const medVault = await MedVault.deploy();
    await medVault.deployed();

    // Upload a record
    await medVault.connect(owner).uploadRecord("testFileHash", "https://s3.bucket/test");

    // Retrieve the record
    const record = await medVault.getRecord(owner.address, 0);

    expect(record[0]).to.equal("testFileHash");
    expect(record[1]).to.equal("https://s3.bucket/test");
    expect(record[2]).to.be.a("object"); // timestamp BigNumber

    // Before granting access, other should be denied access (should revert)
    await expect(
      medVault.connect(other).getRecord(owner.address, 0)
    ).to.be.revertedWith("Access denied");

    // Grant access to other
    await medVault.connect(owner).grantAccess(0, other.address);

    // Now other should be able to access record
    const recordByOther = await medVault.connect(other).getRecord(owner.address, 0);
    expect(recordByOther[0]).to.equal("testFileHash");
  });
});
