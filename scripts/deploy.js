const { ethers } = require("hardhat");

async function main() {
  // Contract deployment parameters
  const initialSupply = ethers.parseUnits("1000000", 18); // 1 million tokens with 18 decimals
  const name = "MyToken"; // Token name
  const symbol = "MTK";   // Token symbol
  const allowedInvestors = 1000; // Max allowed investors
  const decimals = 18; // Token decimals
  const shareCertificate = "https://example.com/sharecertificate";
  const companyHomepage = "https://example.com";
  const companyLegalDocs = "https://example.com/legal";
  const atomicSwapContractAddress = "0x0000000000000000000000000000000000000000"; // Update to real contract address
  //const tradingHoldingPeriod = Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 30); // 30 days from now in Unix time
  const tradingHoldingPeriod = 1726127395; // 30 days from now in Unix time

  // Fetch the contract factory
  const ERC1404Token = await ethers.getContractFactory("ERC1404TokenMinKYCv13");

  // Deploy the contract
  const erc1404Token = await ERC1404Token.deploy(
    initialSupply,
    name,
    symbol,
    allowedInvestors,
    decimals,
    shareCertificate,
    companyHomepage,
    companyLegalDocs,
    atomicSwapContractAddress,
    tradingHoldingPeriod
  );

  //await erc1404Token.deployed();

  console.log("ERC1404 Token deployed to:", erc1404Token.target);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });

