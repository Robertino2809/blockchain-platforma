# Proof of Progress

Autor: Robertino Puhanić

JMBAG: 0253054638

Oblik: Online

Građani i Grad Slatina uplaćuju ETH za gradski projekt, a izvođač dobiva novac po fazama tek kad grad potvrdi da je faza završena.

## Što aplikacija radi

Proof of Progress je gradski fond Slatine na Ethereumu. Građani i grad uplaćuju ETH u zajednički fond i za svaku uplatu automatski dobivaju neprenosive bodove Slatina Token (SLT, 1 SLT = 0,001 ETH) kao trajan zapis doprinosa. Grad objavljuje projekte podijeljene u faze, svaku s cijenom i izvođačem. Kad administrator potvrdi da je faza završena, ugovor u istoj transakciji isplaćuje cijenu faze izvođaču, ali fazu ne smije potvrditi administrator koji ju je dodao ili joj zadnji promijenio cijenu (načelo četiri oka). Svaka uplata, isplata, promjena cijene i otkazivanje javno su vidljivi na lancu.

## Ugovori na Sepoliji

| Ugovor | Adresa |
|---|---|
| SlatinaToken (SLT) | [0x5d47CB693Eb50B947791FBDe02C71E91686Ed334](https://sepolia.etherscan.io/address/0x5d47CB693Eb50B947791FBDe02C71E91686Ed334) |
| ProofOfProgressModul | [0x3430bF7158a6D08E37750F55799C333E65c1b20C](https://sepolia.etherscan.io/address/0x3430bF7158a6D08E37750F55799C333E65c1b20C) |

## Pokretanje

### Ugovori i testovi (Hardhat 3)
```
npm install
npx hardhat compile
npx hardhat test
```

### Sučelje (Vue 3, Pinia, ethers v6)
```
cd frontend
npm install
npm run dev
```
Otvori http://localhost:5173 u pregledniku s MetaMaskom i odaberi mrežu Sepolia.

## Struktura

- `contracts/`: sučelja (`IProofOfProgress.sol`), token (`SlatinaToken.sol`) i modul (`ProofOfProgressModul.sol`)
- `test/`: Hardhat testovi, po jedan za svaki kriterij prihvaćanja
- `frontend/`: Vue sučelje
- `docs/SPEC.md`: specifikacija s kriterijima i sljedivošću
- `docs/DNEVNIK.md`: dnevnik rada s AI-jem
- `docs/slike/`: snimke zaslona provjera

## Okolina
```
$ node -v
v22.13.0
$ git --version
git version 2.55.0
```

## Refleksija

Naučio sam po prvi puta pisati pametne ugovore, napravio sam ERC-20 token, modul s fondom i isplatama i vidio sam ih na pravoj mreži. Naučio sam da je velika razlika između poziva i transakcije. Sigurnost je u pravilima, a ne samo u kodu, propust: jedan administrator prazni fond, bio je u SPEC-u prije ijednog retka koda.
Naučio sam da AI piše uvjerljivo, ali izlazi iz opsega i ne vidi greške u vlastitom tekstu, pa ga treba ograničiti popisom opsega i provjeriti kritičarom u novom chatu.

Dnevnik bih pisao drugačije, odmah nakon svakog koraka, a ne kasnije rekonstruirao, kod deploya bih pazio da ne objavim više primjeraka istog ugovora, jer sam zbog toga postavio administratora na krivi token, ranije bih naučio Hardhat, umjesto da sve prvo isprobavam u Remixu.
