# AI dnevnik

## Etapa 1

### Niša i modul
- **Niša:** transparentno financiranje gradskih projekata u Slatini: građani i grad uplaćuju ETH, a izvođač dobiva novac po fazama tek kad grad potvrdi da je faza završena.
- **Modul:** skupljanje sredstava (ETH)

### Prva transakcija
- **Pošiljatelj:** 0x21ae280e0B5EDF4ac708ff24821c79850E3EcA18
- **Primatelj:** 0xb9B45187EA815BBbFa348d93BFB5FE8B33E4CB74
- **Hash:** 0x1653cb360754875a2729958bef03a19421c1f18532996a15a63b20e51a7a91da
- **Broj bloka:** 12250959
- **Nonce:** 0
- **Gas used:** 21 000 (gas limit je bio 31 500)
- **Gas price:** 1.50000001 Gwei
- **Naknada:** 0.00003150000021 ETH
- **Provjera:** 21 000 × 1.50000001 Gwei = 31 500.00021 Gwei = 0.00003150000021 ETH, jednako naknadi na Etherscanu

### 2026-11-30 — Prvi ciklus s AI-jem (intervju)
- **Tražio sam:** da se AI ponaša kao poslovni analitičar za blockchain aplikacije. Objasnio sam mu da izrađujem aplikaciju za transparentno financiranje gradskih projekata u gradu Slatini. Tražio sam da mi postavi pet pitanja, jedno po jedno, o korisnicima, što dobivaju i što se ne smije dogoditi, te da na kraju sažme što je razumio. Tražio sam ga da mi ne predlaže funkcionalnosti koje mu nisam spominjao. Prompt:
  ```
  Ponašaj se kao poslovni analitičar za blockchain aplikacije. Gradim aplikaciju za: transparentno financiranje gradskih projekata u Slatini: građani i grad uplaćuju ETH, a izvođač dobiva novac po fazama tek kad grad potvrdi da je faza završena. Postavi mi pet pitanja, jedno po jedno, o tome tko su korisnici, što dobivaju i što se ne smije dogoditi. Ne predlaži funkcionalnosti koje nisam spomenuo. Kad završiš, ukratko sažmi što si razumio.
  ```
- **AI je vratio:** Pitao me je tko sudjeluje u projektu i koje su uloge, ide li novac u konkretan projekt ili u zajednički fond i što građanin dobiva, što se ne smije dogoditi, što se mora vidjeti kod promjene cijena i što ako nema novca ili izvođač ne završi. Na kraju je dao sažetak i nekoliko prijedloga: tri opcije za fazu koju izvođač ne završi (otkazivanje faze, promjena izvođača, djelomična isplata), token kao bodove za građane koji uplate i održavanje grada kao Izvan opsega.
- **Provjerio i ispravio:** AI me počeo ispitivati o gradskom fondu i na koji način bi se novac skupljao, nakon čega sam ja počeo objašnjavati kako bi se projekti financirali s naknadama koje građani već i danas plaćaju. AI me počeo ispitivati pitanja koja odlaze od same tematike projekta (imaju smisla, ali su preopširna) te sam se ja morao vratiti na projekt isplate po fazama. Token zajednice, koji je obavezan, nije se pojavio ni u jednom pitanju. Iako sam u promptu zabranio predlaganje funkcionalnosti, AI je na kraju predložio tri opcije koje nisam spomenuo.
- **Naučio sam:** U sljedećem promptu ću navoditi AI da ostane u domeni trenutnog projekta. U idućim promptovima ću mu govoriti koje su granice, kod prompta spominjem da ne predlaže funkcionalnosti koje nisam spomenuo, ali AI ne zna što sam spomenuo te je zato ispitivao o svemu oko niše. U idućim promptovima ću pisati konkretnije što je u projektu, a što nije.

| Odbijeni prijedlog | Zašto |
|---|---|
| Promjena izvođača usred projekta | Može se zloupotrijebiti, ako grad može promijeniti izvođača onda može promijeniti i adresu na koju ide novac. |
| Djelomična isplata za djelomično odrađenu fazu | Trenutno nije predviđeno, aplikacija se koristi za faze koje su završene. |
| Gradski fond za održavanje grada | Tema za neki drugi projekt, trenutno je preopširno da bi se time bavili. |

## Etapa 2

### 2026-12-01 — AI intervju za specifikaciju
- **Tražio sam:** AI da se ponaša kao poslovni analitičar za blockchain aplikacije u kojem mu govorim da mi postavlja jedno po jedno pitanje u kojima ja odgovaram te opisujem aplikaciju. Rekao sam mu da ne predlaže funkcionalnosti koje mu nisam spominjao te ako nešto nedostaje da me pita. Ovaj put sam u prompt dodao popis onoga što je u opsegu, a što nije, kako sam zapisao u E1. Prompt:
  ```
  Ponašaj se kao poslovni analitičar za blockchain aplikacije. Gradim: transparentno financiranje gradskih projekata u Slatini: građani i grad uplaćuju ETH, a izvođač dobiva novac po fazama tek kad grad potvrdi da je faza završena.
  Aplikacija ima token zajednice (ERC-20) i modul: skupljanje sredstava (ETH).

  U opsegu su samo:
  - građani uplaćuju ETH u fond projekta
  - grad objavljuje projekt s fazama i cijenama
  - grad potvrđuje završenu fazu, izvođač dobiva isplatu za tu fazu jednom
  - grad mijenja cijenu nezavršene faze, uz zapis stare i nove cijene i obrazloženja
  - grad otkazuje nezavršenu fazu
  - token: bodovi za građane koji uplate
  Izvan opsega: održavanje grada, mjesečne naknade, djelomične isplate, promjena izvođača.

  Postavljaj mi pitanja jedno po jedno (najviše 12) dok ne dobiješ odgovor na svako pitanje iz popisa odluka u nastavku. Ne predlaži funkcionalnosti koje nisam spomenuo; ako misliš da nešto nedostaje, pitaj me. Pitaj samo o stvarima iz opsega.

  [tablica odluka za token i pitanja za modul skupljanje sredstava iz skripte Vježba 3]

  Kad završimo, popuni docs/SPEC.md prema predlošku u toj datoteci.
  Kriterije prihvaćanja piši isključivo u obliku Zadano / Kada / Tada, s točnom porukom greške za neuspješne slučajeve. Ne piši kod.
  ```
- **AI je vratio:** Postavljao je pitanja o tokenu, oznakama, decimalama, tko izdaje i koliko tokena, kolika je ukupna količina, prenosivost, spaljivanje tokena, tko su vlasnici i administratori, postoji li zajednički fond, što se događa nakon roka i kako funkcioniraju isplate ETH-a izvođačima. Na neka pitanja nisam imao siguran odgovor gdje mi je pisao prednosti i mane svakog pristupa, a odluku sam donosio ja. Na kraju je napisao prvu verziju SPEC-a s 23 kriterija Zadano / Kada / Tada.
- **Provjerio i ispravio:** AI je u SPEC ubacio stvari koje nisam odlučio: funkciju `postaviModul`, odbijanje izravnog slanja ETH-a, prazan naziv projekta i vlasnika koji nije administrator. Uz to je ostavio 5 otvorenih pitanja. Pregledao sam svaku stavku i odlučio što zadržati, a otvorena pitanja sam zatvorio (npr. rok mora biti u budućnosti, otkazivanje traži obrazloženje). U jednom odgovoru sam spomenuo proračun i eure, a AI me upozorio da ugovor vidi samo ETH, pa sam pravilo napisao u ETH-u (1 SLT = 0,001 ETH). Kad sam pitao čemu uopće služi SLT, AI je priznao da iste podatke već imaju događaji `Uplata` i dao tri razloga zašto token ipak ima smisla.
- **Naučio sam:** Naučio sam kako specificirati blockchain projekt uz pomoć AI, naučio sam koje su važne stvari kod blockchain projekata kojih se treba pridržavati.

### 2026-12-02 — AI kritičar specifikacije
- **Tražio sam:** U novom razgovoru, jer AI u istom razgovoru brani tekst koji je sam napisao, tražio sam strogog recenzenta da u SPEC-u pronađe kontradikcije, rubne slučajeve, zloupotrebe i neprovjerljive kriterije, bez hvaljenja. Prompt:
  ```
  Ti si strogi recenzent specifikacija pametnih ugovora. Pročitaj specifikaciju u nastavku
  i pronađi:
  1. kontradikcije,
  2. rubne slučajeve koje nijedan kriterij prihvaćanja ne pokriva,
  3. načine na koje bi korisnik ili administrator mogao zloupotrijebiti pravila,
  4. kriterije koji nisu provjerljivi.
  Za svaki nalaz navedi točan odjeljak i predloži konkretan kriterij prihvaćanja.
  Ne prepravljaj specifikaciju i ne hvali je.
  [zalijepljen cijeli SPEC.md]
  ```
- **AI je vratio:** 43 predložena kriterija (N1–N43) u četiri skupine. Kao tri najozbiljnija nalaza istaknuo je da jedan administrator može sam isprazniti fond, da vlasnik može kao modul postaviti običnu adresu i sam izdavati SLT, i da `postaviModul` nema nijedan kriterij.
- **Provjerio i ispravio:** Nisam prihvatio sve prijedloge jer svaki kriterij u E4 postaje test, a rok je 10.12. Odabrao sam one koji rješavaju stvarne probleme, a malo koštaju. Najozbiljniji nalaz (administrator doda fazu sa svojom adresom i odmah je potvrdi) bio je propust u SPEC-u koji je napisao AI. Predložio sam rješenje u smjeru multisiga, gdje više administratora mora odobriti promjenu. Zbog roka sam odabrao minimalnu verziju, načelo četiri oka (fazu ne može potvrditi administrator koji ju je dodao ili joj zadnji promijenio cijenu), a puni multisig sam stavio u Izvan opsega. SPEC je narastao s 25 na 38 kriterija.
- **Naučio sam:** AI ne vidi propuste u tekstu koji je sam napisao te nakon napisanog teksta treba napisati prompt u novom chatu gdje ce AI analizirati cijeli tekst i napisati što je dobro, a što loše. Naučio sam da ne treba svaku kritiku od strane AI uvažiti te da novi chat ne zna tematiku i pozadinu cijelog razgovora i svih specifikacija kao prvi chat u kojem se cijeli projekt gradio. 

| Nalaz | Odluka (prihvaćeno / odbijeno) | Obrazloženje |
|---|---|---|
| 3.1 Jedan administrator može sam isprazniti fond (doda fazu sa svojom adresom pa je potvrdi) | prihvaćeno, uvedeno načelo četiri oka (N37) | Bez toga jedan administrator može dodati fazu sa svojom adresom kao izvođačem i odmah je potvrditi te isprazniti fond, ako potvrđuje drugi administrator onda jedna osoba ne može sama izvući novac | 
| 2.1 `postaviModul` nema nijedan kriterij | prihvaćeno, dodani K26–K31 | Funkcija postoji, ali nema nijedan kriterij, bez kriterija nema testa, a Sljedivost u E3 traži da svaka funkcija ima barem jedan kriterij. |
| 1.2 Promjena administratora i postavljanje modula ne emitiraju događaj | prihvaćeno, dodani događaji i K32 | Transparentnost je glavna ideja projekta, a promjena administratora je nevidljiva, iz događaja svatko može vidjet tko je i kada imao ovlast isplaćivati novac. |
| 3.1 (N36) Razdoblje objave od 72 h prije potvrde faze | odbijeno | Testovi bi trebali pomicanje vremena te sam to izbacio već kod roka, isti takav problem administratori rješavaju već s četiri oka. |
| 3.2 (N38) Izvođač ne smije uplaćivati, zbog kružnog umnožavanja SLT-a | odbijeno | Izvođač samo uplati s druge adrese, pravilo bi davalo lažnu sigurnost. |
| 3.5 (N40) Prijenos vlasništva u dva koraka (Ownable2Step) | odbijeno, premješteno u Izvan opsega | Ideja je konceptualno dobra, ali drastično mijenja sučelje, dodaje funkcije i testove, za kolegij je dovoljan transferOwnership, a dva koraka su rješenje za produkciju. |

## Etapa 3

### 2026-12-02 — Sučelje ugovora iz specifikacije
- **Tražio sam:** da AI iz SPEC-a napiše dva Solidity sučelja (`ISlatinaToken` i `IProofOfProgressModul`) bez implementacije, s ulogom i oznakama kriterija iznad svake funkcije, i da me pita umjesto da pretpostavlja. Prompt:
  ```
  Iz docs/SPEC.md napiši dva Solidity sučelja (interface) u datoteci contracts/IProofOfProgress.sol za pragma solidity ^0.8.24. Jedno neka bude ISlatinaToken (token, uloge i administracija), a drugo IProofOfProgressModul (modul po izboru). Uključi sve funkcije i događaje iz specifikacije, s točnim tipovima parametara, bez implementacije. Iznad svake funkcije napiši komentar s ulogom koja je smije pozvati i oznakama kriterija (npr. SPEC: K1, K3).
  Ako za neku funkciju moraš nešto pretpostaviti jer nije u specifikaciji, nemoj pretpostavljati, nego mi postavi pitanje.
  ```
- **AI je vratio:** prije pisanja koda postavio je 6 pitanja: trebaju li ERC-20 funkcije biti u sučelju tokena, što vraćaju `projekt` i `faza`, vraća li `dodajFazu` id nove faze, treba li modulu funkcija `token()` i trebaju li parametri događaja biti `indexed`. Nakon mojih odgovora napisao je sučelje koje se u Remixu kompajlira s 0.8.24 bez grešaka i upozorenja.
- **Provjerio i ispravio:** svako pitanje bilo je rupa u SPEC-u. Dopunio sam SPEC (povratne vrijednosti, `token()` i novi kriterij K37) i popunio Sljedivost. Svih 39 kriterija pojavljuje se u tablici barem jednom, a svaka funkcija ima barem jedan kriterij.
- **Naučio sam:** SPEC je imao 38 kriterija i izgleda kao da je gotov, ali je pri pretvaranju u kod odmah vratilo 6 rupa, što vraćaju projekt i faza, vraća li dodajFazu id, nedostaje token(), trebaju li ERC-20 funkcije u sučelju i treba li indexed. Sučelje je jeftina provjera jer su samo potpisi funkcija bez logike i otkrivaju što SPEC nije rekao, puno je lakše ispraviti SPEC sada nego kada je kod već napisan. Svaka funkcija ima svoj kriterij, a svaki kriterij svoju funkciju, kod tog se vidi da ništa nije zaboravljeno niti višak.

### 2026-12-03 — Token i provjera u Remix VM-u
- **Tražio sam:** da AI napiše ugovor `SlatinaToken` koji implementira `ISlatinaToken`, s OpenZeppelin ERC20 i Ownable, točno prema odlukama i porukama grešaka iz SPEC-a. Prompt:
  ```
  Napiši ugovor contracts/SlatinaToken.sol za Solidity ^0.8.24 koji implementira sučelje ISlatinaToken iz contracts/IProofOfProgress.sol. Koristi OpenZeppelin Contracts 5.x (ERC20 i Ownable, konstruktor Ownable(msg.sender)); importe piši kao @openzeppelin/contracts/...
  Drži se docs/SPEC.md: odluke o izdavanju, prenosivosti, decimalama i ovlastima te točno one poruke grešaka koje su u kriterijima, napisane bez č, ć, ž, š, đ. Ne dodaj funkcije kojih nema u sučelju. Modul (IProofOfProgressModul) zasad ne implementiraj. Ako nešto nije u specifikaciji, nemoj pretpostavljati, nego mi postavi pitanje.
  ```
- **AI je vratio:** ugovor koji se kompajlira bez grešaka i upozorenja. Umjesto OpenZeppelinovog `onlyOwner` koristi vlastiti modifier `samoVlasnik`, jer `onlyOwner` baca grešku bez teksta, a SPEC traži poruku "Nisi vlasnik". `transfer`, `transferFrom` i `renounceOwnership` uvijek padaju, a `decimals` vraća 0. Dvije odluke AI je donio sam: redoslijed provjera u `postaviModul` (prvo "Modul je vec postavljen", pa provjere adrese) i neprenosivost preko prepisanih `transfer` i `transferFrom` umjesto unutarnje funkcije `_update`.
- **Provjerio i ispravio:** objavio sam token u Remix VM-u (prvi račun je vlasnik) i ručno provjerio tri kriterija:

| Kriterij | Što sam kliknuo | Očekivano | Dobiveno (poruka iz konzole) |
|---|---|---|---|
| K3 | Vlasnik (0x5B38…) pozvao `postaviAdministratora(0xAb84…, true)`, zatim `jeAdministrator(0xAb84…)` | Uspjeh, događaj `AdministratorPromijenjen`, `jeAdministrator` vraća true | status 1, događaj `AdministratorPromijenjen(0xAb84…, true)`, `decoded output: bool: true` |
| K2 | S drugog računa (0xAb84…) pozvao `postaviAdministratora(0x4B20…, true)` | Pada: "Nisi vlasnik" | status 0, revert: "Nisi vlasnik" |
| K7 | Vlasnik (0x5B38…) pozvao `renounceOwnership` | Pada: "Odricanje nije dopusteno" | revert: "Odricanje nije dopusteno" |

![K3 dio 1](slike/k3-1.png)
![K3 dio 2](slike/k3-2.png)
![K3 dio 3](slike/k3-3.png)
![K2 dio 1](slike/k2-1.png)
![K2 dio 2](slike/k2-2.png)
![K7 dio 1](slike/k7-1.png)
![K7 dio 2](slike/k7-2.png)

**Nalaz:** `renounceOwnership` je u Remixu imala gumb Call umjesto Transact, a konzola je zapisala `call`, a ne transakciju. AI je funkciju označio kao `pure` jer samo pada i ne mijenja stanje, pa je Remix prikazuje kao funkciju za čitanje. Isto vrijedi za `transfer` i `transferFrom`. Ponašanje je ispravno, jer bi i prava transakcija pala s istom porukom. Odstupanje je samo u prikazu: K7 kaže "transakcija pada", a dobiven je poziv koji pada. Odluka: zadržavam pure jer je ponašanje ispravno i nema upozorenja kompajlera, a razlika je samo u prikazu u Remixu.

- **Naučio sam:** Da poziv i transakcija nisu isto, jeAdministrator je call i besplatan je, ne ide u blok i nema hash, dok postaviAdministratora je transakcija, ide u blok, ima hash i troši gas. Neuspješna transakcija košta, revert poništava sve. indexed se vidi u logovima, a adresa je završila u topics i po njoj se može pretraživati, a true je u data.

## Etapa 4

### 2026-12-08 — Modul i testovi
- **Tražio sam:** da AI napiše modul `ProofOfProgressModul` koji implementira `IProofOfProgressModul`, komunicira s tokenom samo kroz `ISlatinaToken` i drži se odluka i poruka grešaka iz SPEC-a, a zatim test za svaki kriterij u Hardhatu 3 (ESM, Mocha, ethers v6). Prompt:
  ```
  Napiši ugovor contracts/ProofOfProgressModul.sol za Solidity ^0.8.24 koji implementira IProofOfProgressModul iz contracts/IProofOfProgress.sol. Modul s tokenom komunicira samo kroz sučelje ISlatinaToken, a adresa tokena predaje se konstruktoru. Drži se docs/SPEC.md: odluke o modulu i točne poruke grešaka iz kriterija, bez č, ć, ž, š, đ. Ne dodaj funkcije kojih nema u sučelju. Ako nešto nije u specifikaciji, nemoj pretpostavljati, nego postavi pitanje.
  ```
- **AI je vratio:** modul (uplate s izdavanjem SLT-a, projekti i faze, potvrda s isplatom preko `call`, četiri oka preko polja `zadnjiUredio`, promjena cijene i otkazivanje) i 40 testova, po jedan za svaki od 39 kriterija (K33 ima dva). Ime svakog testa počinje oznakom kriterija. Lokalno `npx hardhat test` daje 40 passing. U SPEC sam dodao tablicu kriterij → test.
- **Provjerio i ispravio:** Hardhat init je ponudio da prepiše moje datoteke `AGENTS.md`, `README.md` i `.gitignore`. Odbio sam, jer bi izgubio profesorova pravila i podatke iz E1. Nakon inita u repou su ostali Hardhatovi primjeri (`Counter.sol`, `Counter.t.sol`) koji su se vrtjeli kao "3 solidity" testa, pa sam ih obrisao. Prvi `npx hardhat compile` pao je jer OpenZeppelin nije bio instaliran (`HHE902`).
- **Naučio sam:** U potvrdiFazu se faza prvo označi isplaćenom, a tek onda se šalje ETH, jer bi u suprotnom izvođač mogao ponovnim pozivom izvući novac dvaput.

### 2026-12-08 — Greške i slabosti u kodu koji je napisao AI

**1. Konstruktor modula ne provjerava adresu tokena**
- **Što sam uočio:** konstruktor samo sprema adresu (`_token = ISlatinaToken(tokenAdresa)`) bez ikakve provjere. Ako se modul objavi s adresom nula ili s krivim ugovorom, svaka `uplati` i svaka administratorska funkcija pada, a jer je `_token` `immutable`, adresa se ne može ispraviti, nego se modul mora objaviti ponovno.
- **Odluka:** Ne mijenjam, pri deployu provjeravam token()

**2. `network.connect()` je zastario**
- **Što sam uočio:** pri svakom `npx hardhat test` Hardhat 3.24 javlja upozorenje `hre.network.connect() is deprecated ... Use hre.network.create() or hre.network.getOrCreate()`. AI je testove napisao po primjeru iz uputa, koji koristi stariji način.
- **Odluka:** Ostavljam, to je način iz uputa i testovi prolaze

**3. K12 ne testira vlasnika koji nije administrator**
- **Što sam uočio:** test K12 poziva svih pet administratorskih funkcija s računom `drugi`, koji nije ni vlasnik ni administrator. Matrica ovlasti za vlasnika kaže "ne (osim ako je i administrator)", ali nijedan test ne provjerava da vlasnik koji nije administrator stvarno pada.
- **Odluka:** Ostavljam, modul uopće ne zna tko je vlasnik, nego pita samo jeAdministrator

## Etapa 5

### 2026-12-09 — Objava na Sepoliji
- **Tražio sam:** da mi AI vodi objavu tokena i modula na Sepoliju iz Remixa preko MetaMaska, povezivanje ugovora (`postaviModul`), postavljanje dva administratora i prvi projekt s fazom.
- **AI je vratio:** redoslijed koraka (token, modul s adresom tokena u konstruktoru, `postaviModul`, dva administratora, `objaviProjekt`, `dodajFazu`) i provjeru da `token()` na modulu vraća adresu tokena.
- **Provjerio i ispravio:**
  - Remix nije vidio MetaMask kao "Injected Provider". U Braveu se MetaMask nalazi pod Browser Extension.
  - Kod deploya modula MetaMask je javio da nemam dovoljno Sepolia ETH-a za naknadu, pa sam uzeo ETH s faucet-a.
  - Zbog ponovljenih klikova na Deploy na Sepoliji su završila tri primjerka SlatinaTokena. Administratora sam prvo postavio na krivom primjerku (`0xdb9B…`), pa je `objaviProjekt` pao s porukom "Nisi administrator" jer modul pita samo svoj token. Provjerom `token()` na modulu utvrdio sam koji je pravi (`0x5d47…`) i ponovio postavljanje na njemu.
  - Prema odluci iz E4 provjerio sam `token()` odmah nakon deploya modula.
- **Naučio sam:** Da modul pita samo svoj token, pa administrator postavljen na drugom primjerku ne vrijedi ništa, također naučio sam zašto je provjera token() nakon deploya stvarno trebala.

### 2026-12-09 — Vue sučelje i scenariji
- **Tražio sam:** Vue sučelje (Vue 3, Pinia, ethers v6, mapa `frontend/` prema AGENTS.md) koje se spaja na MetaMask, poziva barem dvije funkcije i prikazuje poruke grešaka iz ugovora.
- **AI je vratio:** sučelje sa spajanjem MetaMaska i provjerom mreže Sepolia, prikazom bodova, uloge i stanja fonda, uplatom (`uplati`), popisom projekata i faza te potvrdom faze (`potvrdiFazu`). Poruka iz `require` prikazuje se na ekranu.
- **Provjerio i ispravio:** odradio sam tri scenarija na Sepoliji:

| Scenarij | Račun | Očekivano | Dobiveno |
|---|---|---|---|
| Uplata 0,01 ETH | Account 1 | 10 SLT, fond 0,01 ETH | 10 SLT, fond 0,01 ETH, "Uplata uspjela" |
| Potvrda faze koju je dodao isti administrator | Account 1 | Pada: "Isti administrator ne moze potvrditi" | "Ugovor je odbio: Isti administrator ne moze potvrditi", MetaMask se nije ni otvorio |
| Potvrda faze od drugog administratora | Account 2 | Izvođač dobiva 0,005 ETH, faza Isplacena | "Potvrda faze uspjela", fond 0,005 ETH, faza Isplacena |

![Spojeno](slike/e5-1-spojeno.png)
![Uplata](slike/e5-2-uplata.png)
![Odbijeno](slike/e5-3-odbijeno.png)
![Isplata](slike/e5-4-isplata.png)

  Nakon prebacivanja na Account 2 u MetaMasku sučelje je i dalje pokazivalo Account 1. Account 2 sam morao posebno povezati sa stranicom i ponovno učitati stranicu.
- **Naučio sam:** Kako napraviti deploy tokena, kako postavljati administratora i module, ethers simulira transakciju prije slanja, pa odbijena potvrda nije ni otvorila MetaMask i nije potrošila gas. Poruka iz require stiže do korisnika kroz e.reason.