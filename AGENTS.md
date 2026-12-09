# Pravila projekta

## Projekt
- Naziv: Proof of Progress
- Zajednica: gradska uprava, izvođači radova i građani Grada Slatine
- Opis: Građani i grad uplaćuju ETH za gradski projekt, a izvođač dobiva novac po fazama tek kad grad potvrdi da je faza završena.

## Stack (koristi točno ove verzije)
- Frontend: Vue 3 (script setup), Pinia, Vite, u mapi frontend/
- Pametni ugovori (od T4): Solidity ^0.8.24, OpenZeppelin Contracts 5.x,
  Hardhat 3 (ESM, TypeScript), testovi: Mocha + ethers v6
- Mreža: Sepolia (chainId 11155111)

## Pravila rada
- Prije pisanja koda predloži kratak plan i pričekaj potvrdu.
- Mijenjaj samo datoteke potrebne za zadatak.
- Ne dodaj nove biblioteke bez pitanja.
- Svaka nova funkcija ugovora mora imati test, uključujući neuspješan slučaj.
- Za slanje ETH-a koristi call s provjerom, nikad transfer.
- Poruke u require piši bez dijakritike.
- Nikad ne traži, ne ispisuj i ne spremaj privatne ključeve.
- Na kraju ukratko objasni što si promijenio i zašto.

## Greške koje je AI već radio u ovom projektu
- E1 | U intervjuu je izašao iz opsega i prekršio uputu "ne predlaži funkcionalnosti" predlaganjem tri opcije
- E2 | U SPEC je ubacio stvari koje nisam odlučio (postaviModul, odbijanje izravnog slanja ETH-a, prazan naziv)
- E2 | SPEC koji je napisao AI dopuštao je jednom administratoru da isprazni fond. Pronašao ga je kritičar u novom chatu.
- E3 | Označio je renounceOwnership, transfer, transferFrom kao pure, pa ih Remix prikazuje kao Call, a ne kao transakciju
- E4 | Testovi koriste network.connect(), koji je zastario
- E4 | Konstruktor modula ne provjerava adresu tokena
- E4 | Test K12 ne pokriva vlasnika koji nije administrator

