# NGO Campaign DApp

A decentralized application (DApp) for NGOs to create and manage fundraising campaigns using blockchain technology. This platform enables transparent campaign management for various causes such as tree plantation, blood donation, old age home support, orphanages, and social events.

## Features

- **Create Campaigns**: NGOs can create fundraising campaigns with details, goals, and images
- **Donate to Campaigns**: Users can donate Ether to campaigns they want to support
- **Campaign Dashboard**: NGOs can manage their campaigns and track donations
- **Transparent Transactions**: All donations and fund movements are recorded on the blockchain
- **Campaign Status Management**: Mark campaigns as active, completed or cancelled
- **Funds Withdrawal**: Campaign owners can withdraw collected funds

## Technology Stack

- **Smart Contracts**: Solidity
- **Frontend**: HTML, CSS (Bootstrap), JavaScript
- **Web3 Integration**: Web3.js
- **Blockchain Connection**: MetaMask
- **Development Environment**: Truffle Suite
- **Testing Network**: Ganache (local Ethereum blockchain)

## Prerequisites

- [Node.js](https://nodejs.org/) (v12 or higher)
- [MetaMask](https://metamask.io/) browser extension
- [Ganache](https://www.trufflesuite.com/ganache) for local blockchain development
- [Truffle](https://www.trufflesuite.com/truffle) for smart contract development

## Getting Started

### 1. Setup Local Blockchain with Ganache

1. Download and install Ganache
2. Launch Ganache and create a new workspace
3. Configure Ganache to use the following settings:
   - Port Number: 7545
   - Network ID: 5777

### 2. Install MetaMask and Connect to Ganache

1. Install the MetaMask browser extension
2. Setup MetaMask account
3. Connect MetaMask to Ganache by adding a new network with the following details:
   - Network Name: Ganache
   - New RPC URL: http://127.0.0.1:7545
   - Chain ID: 5777
   - Currency Symbol: ETH
4. Import an account from Ganache to MetaMask using the private key of one of the Ganache accounts

### 3. Deploy Smart Contracts

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Compile and migrate the contracts:
   ```
   truffle compile
   truffle migrate
   ```

### 4. Run the Application

1. Open the project in your web browser by opening the index.html file

## Project Structure

```
ngo-campaign-dapp/
├── contracts/             # Solidity smart contracts
├── migrations/            # Truffle migration scripts
├── test/                  # Contract tests
├── css/                   # CSS stylesheets
├── js/                    # JavaScript files
├── images/                # Image assets
├── index.html             # Home page
├── dashboard.html         # Dashboard page
├── create-campaign.html   # Campaign creation page
├── campaign-details.html  # Campaign details page
└── README.md              # Project documentation
```

## Smart Contract Overview

The `NGOCampaign.sol` contract includes the following main functions:

- `createCampaign`: Create a new fundraising campaign
- `donate`: Make a donation to a campaign
- `changeCampaignStatus`: Change the status of a campaign (active, completed, cancelled)
- `withdrawFunds`: Withdraw funds from a campaign
- Various getter functions to retrieve campaign and donation data

## License

This project is licensed under the MIT License.

## Acknowledgements

- [Truffle Suite](https://www.trufflesuite.com/)
- [Web3.js](https://web3js.readthedocs.io/)
- [Bootstrap](https://getbootstrap.com/)
- [MetaMask](https://metamask.io/) 