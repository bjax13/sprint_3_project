import { ethers } from 'hardhat'
import { Provider } from '@ethersproject/abstract-provider'
import { PowDAO } from '../typechain-types'

async function main() {
  let user1: string

  let provider: Provider

  let p1PowDAO: PowDAO

  const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000'
  const [user1Signer, user2Signer, user3Signer] = await ethers.getSigners()

  user1 = user1Signer.address

  provider = user1Signer.provider as Provider

  const PowDAO = await ethers.getContractFactory('PowDAO')
  p1PowDAO = await PowDAO.deploy([
    user1Signer.address,
    user2Signer.address,
    user3Signer.address,
  ])
  await p1PowDAO.deployed()
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
