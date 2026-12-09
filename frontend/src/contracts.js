// ABI kopiran iz Hardhat artifacts (npx hardhat compile)
// Adrese upiši nakon objave na Sepoliji (Remix → Deployed Contracts)
export const TOKEN_ADRESA = "0x5d47CB693Eb50B947791FBDe02C71E91686Ed334";
export const MODUL_ADRESA = "0x3430bF7158a6D08E37750F55799C333E65c1b20C";

export const TOKEN_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "allowance",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "needed",
        "type": "uint256"
      }
    ],
    "name": "ERC20InsufficientAllowance",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "sender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "balance",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "needed",
        "type": "uint256"
      }
    ],
    "name": "ERC20InsufficientBalance",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "approver",
        "type": "address"
      }
    ],
    "name": "ERC20InvalidApprover",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "receiver",
        "type": "address"
      }
    ],
    "name": "ERC20InvalidReceiver",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "sender",
        "type": "address"
      }
    ],
    "name": "ERC20InvalidSender",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      }
    ],
    "name": "ERC20InvalidSpender",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "owner",
        "type": "address"
      }
    ],
    "name": "OwnableInvalidOwner",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "account",
        "type": "address"
      }
    ],
    "name": "OwnableUnauthorizedAccount",
    "type": "error"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "adresa",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "bool",
        "name": "aktivan",
        "type": "bool"
      }
    ],
    "name": "AdministratorPromijenjen",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "value",
        "type": "uint256"
      }
    ],
    "name": "Approval",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "modul",
        "type": "address"
      }
    ],
    "name": "ModulPostavljen",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "previousOwner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "value",
        "type": "uint256"
      }
    ],
    "name": "Transfer",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      }
    ],
    "name": "allowance",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "value",
        "type": "uint256"
      }
    ],
    "name": "approve",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "account",
        "type": "address"
      }
    ],
    "name": "balanceOf",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "decimals",
    "outputs": [
      {
        "internalType": "uint8",
        "name": "",
        "type": "uint8"
      }
    ],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "primatelj",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "kolicina",
        "type": "uint256"
      }
    ],
    "name": "izdaj",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "adresa",
        "type": "address"
      }
    ],
    "name": "jeAdministrator",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "name",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "adresa",
        "type": "address"
      },
      {
        "internalType": "bool",
        "name": "aktivan",
        "type": "bool"
      }
    ],
    "name": "postaviAdministratora",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "modul",
        "type": "address"
      }
    ],
    "name": "postaviModul",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "renounceOwnership",
    "outputs": [],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "symbol",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalSupply",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "transfer",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "transferFrom",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

export const MODUL_ABI = [
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "tokenAdresa",
        "type": "address"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "staraCijena",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "novaCijena",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "obrazlozenje",
        "type": "string"
      }
    ],
    "name": "CijenaPromijenjena",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "cijena",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "izvodac",
        "type": "address"
      }
    ],
    "name": "FazaDodana",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "izvodac",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "iznos",
        "type": "uint256"
      }
    ],
    "name": "FazaIsplacena",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "obrazlozenje",
        "type": "string"
      }
    ],
    "name": "FazaOtkazana",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "naziv",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "rok",
        "type": "uint256"
      }
    ],
    "name": "ProjektObjavljen",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "uplatitelj",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "iznos",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "bodovi",
        "type": "uint256"
      }
    ],
    "name": "Uplata",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "brojProjekata",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "opis",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "cijena",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "izvodac",
        "type": "address"
      }
    ],
    "name": "dodajFazu",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      }
    ],
    "name": "faza",
    "outputs": [
      {
        "internalType": "string",
        "name": "opis",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "cijena",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "izvodac",
        "type": "address"
      },
      {
        "internalType": "enum IProofOfProgressModul.StatusFaze",
        "name": "status",
        "type": "uint8"
      },
      {
        "internalType": "address",
        "name": "zadnjiUredio",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "naziv",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "rok",
        "type": "uint256"
      }
    ],
    "name": "objaviProjekt",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "obrazlozenje",
        "type": "string"
      }
    ],
    "name": "otkaziFazu",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      }
    ],
    "name": "potvrdiFazu",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      }
    ],
    "name": "projekt",
    "outputs": [
      {
        "internalType": "string",
        "name": "naziv",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "rok",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "brojFaza",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projektId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "fazaId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "novaCijena",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "obrazlozenje",
        "type": "string"
      }
    ],
    "name": "promijeniCijenu",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "stanjeFonda",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "token",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "uplati",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  }
];
