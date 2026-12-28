/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS script run directly by Node */
const { ethers } = require("hardhat");

async function main() {
  const address = "0x077b59a3751Cd6682534C8203aAb29113876af01";
  const balance = await ethers.provider.getBalance(address);
  console.log(`Address: ${address}`);
  console.log(`Balance: ${ethers.formatEther(balance)} TTRUST`);
  console.log(`Balance in wei: ${balance.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });