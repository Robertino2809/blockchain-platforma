# Specifikacija: Proof of Progress

## Opis
Proof of Progress je aplikacija za transparentno financiranje gradskih projekata u Slatini. Građani (i grad) uplaćuju ETH u zajednički gradski fond; uplata predstavlja porez ili prirez koji se inače plaća gradu. Grad objavljuje projekte podijeljene u faze s cijenom i izvođačem. Kad administrator potvrdi da je faza završena, ugovor automatski isplaćuje cijenu faze izvođaču iz fonda. Svaka uplata, isplata, promjena cijene i otkazivanje javno su vidljivi na lancu. Za svaku uplatu uplatitelj automatski dobiva bodove Slatina Token (SLT) kao trajan zapis doprinosa. SLT postoji kao token, a ne samo kao povijest uplata, jer se doprinos tako vidi jednim pozivom (`balanceOf`) i izravno u novčaniku, jer kao standardni ERC-20 radi u svakom novčaniku i block exploreru bez dodatnog koda, i jer je temelj za moguće buduće glasanje građana o projektima.

## Korisnici i uloge
| Uloga | Tko je u stvarnosti | Kako se prepoznaje na lancu |
|---|---|---|
| Vlasnik | Grad Slatina kao institucija (ključ drži gradonačelnik) | adresa koja je objavila ugovore (`owner`) |
| Administrator | gradski službenici | adresa koju je vlasnik postavio kao administratora |
| Uplatitelj | građanin ili grad koji uplaćuje u fond | bilo koja adresa koja pozove `uplati` |
| Izvođač | firma koja radi fazu | adresa upisana uz fazu |
| Posjetitelj | bilo tko | bilo koja adresa; samo čita podatke |

Uloge su odvojene. Vlasnik nije automatski administrator; ako treba, postavlja sam sebe.

## Odluke o tokenu
| Odluka | Odluka za Proof of Progress |
|---|---|
| Naziv, oznaka, decimale | Slatina Token, SLT, 0 decimala |
| Izdavanje | Automatski, samo modul, u trenutku uplate. 1 SLT za svakih 0,001 ETH. Najviše 1000 SLT odjednom (jer je najviša uplata 1 ETH). Nitko ne izdaje tokene ručno. |
| Ukupna količina | Bez gornje granice. SLT nije sredstvo plaćanja nego zapis doprinosa; granica bi značila da građani nakon nekog vremena plaćaju, a ne dobivaju zapis. |
| Prenosivost | Neprenosiv. `transfer` i `transferFrom` uvijek padaju s porukom "Token nije prenosiv". `approve` je dopušten, ali nema učinka jer `transferFrom` uvijek pada. |
| Trošenje | Ne može se potrošiti ni spaliti. Bodovi se izdaju automatski prema uplati, pa nema greške koju bi trebalo ispraviti; spaljivanje bi gradu dalo moć brisanja doprinosa. |
| Administratori | Samo vlasnik dodaje i uklanja administratore. Administrator ne može ukloniti drugog administratora ni vlasnika. Svaka promjena emitira događaj `AdministratorPromijenjen`, pa se iz zapisa vidi tko je kada imao ovlast. `transferOwnership` ne uklanja automatski bivšeg vlasnika iz administratora; novi vlasnik ga uklanja pozivom `postaviAdministratora(bivsiVlasnik, false)`. |
| Gubitak ključa | Vlasništvo se može prenijeti (`transferOwnership`), npr. pri promjeni gradonačelnika. Čuvanje seed fraze izvan lanca i prihvaćanje rizika potpunog gubitka ključa su procesni zahtjevi gradske uprave, a ne svojstva ugovora (u produkciji: multisig, vidi Izvan opsega). `renounceOwnership` nije dopušten. |

## Odluke o modulu
| Pitanje iz skripte | Odluka |
|---|---|
| Cilj i rok | Jedan zajednički fond za sve projekte, pa projekt nema zaseban cilj skupljanja. Ukupnu cijenu projekta (zbroj faza) računa sučelje, ugovor je ne sprema. Svaki projekt ima rok do kojeg treba biti gotov. |
| Što ako cilj nije dosegnut do roka | Rok je informacija: sprema se na lanac i svatko ga vidi, ali nakon roka ugovor ništa ne blokira. |
| Tko i kada isplaćuje | Ugovor automatski, u istoj transakciji u kojoj administrator potvrdi fazu, šalje cijenu faze izvođaču te faze. Svaka faza ima svog izvođača. Faza se označi kao isplaćena prije slanja ETH-a; ETH se šalje preko `call` s provjerom. |
| Minimalna uplata | 0,001 ETH. Uplata mora biti višekratnik 0,001 ETH, inače se odbija. Najviša uplata je 1 ETH po transakciji (ne po adresi); granica štiti od pogrešno upisanog iznosa, a ne ograničava ukupni doprinos. |
| Povlačenje prije roka | Ne. Uplata je porez/prirez, a porez je obavezan. Funkcija za povrat ne postoji. |
| Bodovi za uplatu | Da, svi koji uplate (građani i grad) dobivaju SLT po istom pravilu, jer ugovor vidi samo adrese. |
| Promjena cijene | Administrator smije promijeniti cijenu aktivne (nepotvrđene, neotkazane) faze, na manju ili veću, ali ne na 0. Uz promjenu se obavezno bilježe stara cijena, nova cijena i obrazloženje. Pri potvrdi se isplaćuje trenutna (zadnja) cijena faze. |
| Otkazivanje | Administrator smije otkazati aktivnu fazu, uz obavezno obrazloženje. Otkazivanje je konačno: otkazana faza se ne može potvrditi, promijeniti ni ponovno aktivirati. Novac ostaje u fondu. Projektu se smiju dodavati nove faze i nakon što je neka faza isplaćena ili otkazana. |
| Načelo četiri oka | Administrator koji je dodao fazu ili joj zadnji promijenio cijenu ne može je potvrditi; potvrdu mora dati drugi administrator. Time nijedan administrator sam ne može isplatiti novac (npr. dodati fazu sa svojom adresom ili podići cijenu pa odmah potvrditi). Potvrda drugog administratora je odobrenje promjene. Puno odobravanje M od N je izvan opsega. |

## Funkcije

### Token (SlatinaToken)
| Funkcija | Tko smije | Ulaz | Što radi | Kada pada (poruka) |
|---|---|---|---|---|
| `postaviAdministratora(adresa, aktivan)` | vlasnik | adresa, true/false | dodaje ili uklanja administratora, emitira `AdministratorPromijenjen(adresa, aktivan)` | nije vlasnik: "Nisi vlasnik"; adresa nula: "Neispravna adresa" |
| `jeAdministrator(adresa)` | svi (čitanje) | adresa | vraća je li adresa administrator | ne pada |
| `postaviModul(adresa)` | vlasnik | adresa modula | postavlja adresu modula koji smije izdavati SLT, emitira `ModulPostavljen(adresa)` | nije vlasnik: "Nisi vlasnik"; adresa nula: "Neispravna adresa"; adresa nije ugovor (nema koda): "Modul mora biti ugovor"; modul već postavljen: "Modul je vec postavljen" (modul se postavlja samo jednom i ne može se promijeniti) |
| `izdaj(primatelj, kolicina)` | samo modul | adresa, broj bodova | izdaje SLT primatelju | nije modul: "Samo modul izdaje bodove" |
| `transfer`, `transferFrom` | nitko | standardni ERC-20 | — | uvijek: "Token nije prenosiv" |
| `renounceOwnership` | nitko | — | — | uvijek: "Odricanje nije dopusteno" |
| `transferOwnership(novaAdresa)` | vlasnik | adresa | prenosi vlasništvo | nije vlasnik: greška OpenZeppelina `OwnableUnauthorizedAccount` |
| `balanceOf`, `totalSupply`, `name`, `symbol`, `decimals` | svi (čitanje) | standardni ERC-20 | standardno; `decimals` vraća 0 | ne pada |

### Modul (ProofOfProgressModul)
| Funkcija | Tko smije | Ulaz | Što radi | Kada pada (poruka) |
|---|---|---|---|---|
| `uplati()` (payable) | bilo tko | ETH | prima ETH u fond, izdaje uplatitelju iznos / 0,001 ETH bodova SLT, emitira `Uplata` | iznos manji od 0,001 ETH ili veći od 1 ETH: "Uplata mora biti od 0.001 do 1 ETH"; nije višekratnik 0,001 ETH: "Uplata mora biti visekratnik 0.001 ETH" |
| `objaviProjekt(naziv, rok)` | administrator | tekst, vrijeme (unix) | stvara projekt, vraća njegov id, emitira `ProjektObjavljen` | nije administrator: "Nisi administrator"; prazan naziv: "Naziv je obavezan"; rok nije u budućnosti: "Rok mora biti u buducnosti" |
| `dodajFazu(projektId, opis, cijena, izvodac)` | administrator | id, tekst, wei, adresa | dodaje aktivnu fazu projektu, pamti administratora koji ju je dodao, vraća id nove faze, emitira `FazaDodana` | nije administrator: "Nisi administrator"; projekt ne postoji: "Projekt ne postoji"; cijena 0: "Cijena mora biti veca od 0"; izvođač adresa nula: "Neispravna adresa" |
| `potvrdiFazu(projektId, fazaId)` | administrator (drugi, ne onaj koji je zadnji uređivao fazu) | id, id | označi fazu isplaćenom, pošalje trenutnu cijenu izvođaču, emitira `FazaIsplacena` | nije administrator: "Nisi administrator"; projekt ne postoji: "Projekt ne postoji"; faza ne postoji: "Faza ne postoji"; već isplaćena: "Faza je vec isplacena"; otkazana: "Faza je otkazana"; isti administrator koji je dodao fazu ili zadnji promijenio cijenu: "Isti administrator ne moze potvrditi"; fond manji od cijene: "Nema dovoljno sredstava"; slanje nije uspjelo: "Isplata nije uspjela" |
| `promijeniCijenu(projektId, fazaId, novaCijena, obrazlozenje)` | administrator | id, id, wei, tekst | mijenja cijenu, pamti tko je zadnji promijenio cijenu, emitira `CijenaPromijenjena` sa starom i novom cijenom i obrazloženjem | nije administrator: "Nisi administrator"; projekt ne postoji: "Projekt ne postoji"; faza ne postoji: "Faza ne postoji"; već isplaćena: "Faza je vec isplacena"; otkazana: "Faza je otkazana"; nova cijena 0: "Cijena mora biti veca od 0"; prazno obrazloženje: "Obrazlozenje je obavezno" |
| `otkaziFazu(projektId, fazaId, obrazlozenje)` | administrator | id, id, tekst | označi fazu otkazanom, emitira `FazaOtkazana` s obrazloženjem | nije administrator: "Nisi administrator"; projekt ne postoji: "Projekt ne postoji"; faza ne postoji: "Faza ne postoji"; već isplaćena: "Faza je vec isplacena"; već otkazana: "Faza je otkazana"; prazno obrazloženje: "Obrazlozenje je obavezno" |
| `projekt(projektId)`, `faza(projektId, fazaId)`, `brojProjekata()`, `stanjeFonda()` | svi (čitanje) | id | `projekt` vraća `naziv, rok, brojFaza`; `faza` vraća `opis, cijena, izvodac, status, zadnjiUredio`; `brojProjekata` vraća broj projekata; `stanjeFonda` vraća ETH saldo modula | nepostojeći id: "Projekt ne postoji" / "Faza ne postoji" |
| `token()` | svi (čitanje) | — | vraća adresu tokena SLT | ne pada |

Izravno slanje ETH-a na adresu modula (bez poziva `uplati`) se odbija, jer bi zaobišlo izdavanje bodova. ETH ipak može stići na ugovor bez poziva (npr. `selfdestruct` drugog ugovora), pa stanje fonda može biti veće od zbroja uplata umanjenog za isplate; takav ETH se troši za isplate kao i ostatak fonda.

**Redoslijed provjera** (kad vrijedi više uvjeta za pad, javlja se prvi po ovom redu): ovlast → postojanje projekta → postojanje faze → status faze → ulazni podaci → sredstva u fondu.

## Matrica ovlasti
| Funkcija | Vlasnik | Administrator | Uplatitelj | Izvođač | Posjetitelj |
|---|---|---|---|---|---|
| `postaviAdministratora` | da | ne | ne | ne | ne |
| `postaviModul` | da | ne | ne | ne | ne |
| `transferOwnership` | da | ne | ne | ne | ne |
| `renounceOwnership` | ne | ne | ne | ne | ne |
| `izdaj` | ne (samo modul) | ne | ne | ne | ne |
| `transfer`, `transferFrom` | ne | ne | ne | ne | ne |
| `uplati` | da | da | da | da | da |
| `objaviProjekt` | ne (osim ako je i administrator) | da | ne | ne | ne |
| `dodajFazu` | ne (osim ako je i administrator) | da | ne | ne | ne |
| `potvrdiFazu` | ne (osim ako je i administrator) | da (ako nije zadnji uređivao fazu) | ne | ne | ne |
| `promijeniCijenu` | ne (osim ako je i administrator) | da | ne | ne | ne |
| `otkaziFazu` | ne (osim ako je i administrator) | da | ne | ne | ne |
| čitanje (`balanceOf`, `projekt`, `faza`, `stanjeFonda`…) | da | da | da | da | da |

## Model podataka na lancu
**Token:** saldo SLT po adresi, ukupna količina, vlasnik, popis administratora (adresa → da/ne), adresa modula. Događaji: `AdministratorPromijenjen(adresa, aktivan)`, `ModulPostavljen(adresa)` i standardni ERC-20 `Transfer` pri izdavanju.

**Modul:**
- Projekt: `id`, `naziv`, `rok` (unix vrijeme), broj faza.
- Faza: `id` (numerira se po projektu, od 0), `opis`, `cijena` (wei), `izvodac` (adresa), `status` (Aktivna / Isplacena / Otkazana), `zadnjiUredio` (administrator koji je dodao fazu ili joj zadnji promijenio cijenu).
- Stanje fonda = ETH saldo ugovora modula.
- Događaji (trajni javni zapis): `Uplata(uplatitelj, iznos, bodovi)`, `ProjektObjavljen(projektId, naziv, rok)`, `FazaDodana(projektId, fazaId, cijena, izvodac)`, `FazaIsplacena(projektId, fazaId, izvodac, iznos)`, `CijenaPromijenjena(projektId, fazaId, staraCijena, novaCijena, obrazlozenje)`, `FazaOtkazana(projektId, fazaId, obrazlozenje)`.

## Što se NE sprema na blockchain
- imena, OIB-i i adrese stanovanja građana (osobni podaci, GDPR pravo na brisanje)
- koliko poreza ili prireza tko duguje i je li platio "ovaj mjesec"
- podaci o firmi izvođača osim njegove adrese novčanika (ugovori, kontakt osobe)
- tko je službenik iza koje administratorske adrese i tko ga je ovlastio
- dokumentacija projekta (nacrti, troškovnici, fotografije radova)
- seed fraza i privatni ključevi

Naziv projekta, opis faze i obrazloženja su slobodan tekst koji trajno ostaje na lancu. Službenici u njih ne smiju upisivati osobne podatke (imena, OIB-e); to je procesno pravilo gradske uprave jer ga ugovor ne može provjeriti.

## Kriteriji prihvaćanja

### Token
- **K1:** Zadano je adresa A uplatila 0,005 ETH preko modula, kada se pozove `balanceOf(A)`, tada je rezultat 5, a `decimals()` je 0.
- **K2:** Zadano adresa B nije vlasnik, kada pozove `postaviAdministratora`, tada transakcija pada s porukom "Nisi vlasnik".
- **K3:** Zadano vlasnik, kada pozove `postaviAdministratora(C, true)`, tada `jeAdministrator(C)` vraća true; kada zatim pozove `postaviAdministratora(C, false)`, tada `jeAdministrator(C)` vraća false.
- **K4:** Zadano A ima 5 SLT, kada pozove `transfer(B, 1)`, tada transakcija pada s porukom "Token nije prenosiv", a salda A i B se ne mijenjaju.
- **K5:** Zadano A ima 5 SLT i odobrio je B-u 5 SLT, kada B pozove `transferFrom(A, B, 1)`, tada transakcija pada s porukom "Token nije prenosiv".
- **K6a:** Zadano adresa B nije modul ni vlasnik, kada pozove `izdaj(A, 10)`, tada transakcija pada s porukom "Samo modul izdaje bodove".
- **K6b:** Zadano vlasnik (koji nije modul), kada pozove `izdaj(A, 10)`, tada transakcija pada s porukom "Samo modul izdaje bodove".
- **K7:** Zadano vlasnik, kada pozove `renounceOwnership`, tada transakcija pada s porukom "Odricanje nije dopusteno", a vlasnik ostaje isti.
- **K8:** Zadano administrator C nije vlasnik, kada pozove `postaviAdministratora(D, false)` za drugog administratora D, tada transakcija pada s porukom "Nisi vlasnik", a D ostaje administrator.

### Modul
- **K9:** Zadano fond je prazan, kada adresa A pozove `uplati` s 0,01 ETH, tada stanje fonda je 0,01 ETH, A ima 10 SLT i emitiran je događaj `Uplata(A, 0,01 ETH, 10)`.
- **K10:** Zadano bilo koja adresa, kada pozove `uplati` s 0,0015 ETH, tada transakcija pada s porukom "Uplata mora biti visekratnik 0.001 ETH", a stanje fonda i saldo SLT se ne mijenjaju.
- **K11a:** Zadano bilo koja adresa, kada pozove `uplati` s 1,001 ETH, tada transakcija pada s porukom "Uplata mora biti od 0.001 do 1 ETH".
- **K11b:** Zadano bilo koja adresa, kada pozove `uplati` s 0 ETH, tada transakcija pada s porukom "Uplata mora biti od 0.001 do 1 ETH".
- **K12:** Zadano adresa nije administrator, kada pozove `objaviProjekt`, `dodajFazu`, `potvrdiFazu`, `promijeniCijenu` ili `otkaziFazu`, tada transakcija pada s porukom "Nisi administrator".
- **K13:** Zadano administrator, kada pozove `objaviProjekt("Glavna ulica", rok)` i zatim `dodajFazu(0, "Skidanje asfalta", 1 ETH, izvodac)`, tada `brojProjekata()` vraća 1, `projekt(0)` vraća naziv "Glavna ulica", taj rok i 1 fazu, `faza(0, 0)` vraća cijenu 1 ETH, tog izvođača i status Aktivna, te su emitirani `ProjektObjavljen(0, "Glavna ulica", rok)` i `FazaDodana(0, 0, 1 ETH, izvodac)`.
- **K14:** Zadano administrator, kada pozove `dodajFazu` s cijenom 0, tada transakcija pada s porukom "Cijena mora biti veca od 0".
- **K15:** Zadano fond ima 2 ETH i faza 0 projekta 0 je aktivna s cijenom 1 ETH, kada administrator pozove `potvrdiFazu(0, 0)`, tada izvođač dobije 1 ETH, fond ima 1 ETH, faza ima status Isplacena i emitiran je `FazaIsplacena(0, 0, izvodac, 1 ETH)`.
- **K16:** Zadano faza je već isplaćena, kada administrator ponovno pozove `potvrdiFazu` za tu fazu, tada transakcija pada s porukom "Faza je vec isplacena", a izvođač ne dobiva ništa.
- **K17:** Zadano fond ima 0,5 ETH i aktivna faza ima cijenu 1 ETH, kada administrator pozove `potvrdiFazu`, tada transakcija pada s porukom "Nema dovoljno sredstava", a faza ostaje Aktivna.
- **K18:** Zadano aktivna faza ima cijenu 1 ETH, kada administrator pozove `promijeniCijenu` s novom cijenom 1,2 ETH i obrazloženjem "Poskupljenje asfalta", tada faza ima cijenu 1,2 ETH i emitiran je `CijenaPromijenjena(projektId, fazaId, 1 ETH, 1,2 ETH, "Poskupljenje asfalta")`.
- **K19:** Zadano aktivna faza, kada administrator pozove `promijeniCijenu` s praznim obrazloženjem, tada transakcija pada s porukom "Obrazlozenje je obavezno"; kada pozove s novom cijenom 0, tada pada s porukom "Cijena mora biti veca od 0".
- **K20:** Zadano faza je isplaćena, kada administrator pozove `promijeniCijenu` za tu fazu, tada transakcija pada s porukom "Faza je vec isplacena".
- **K21:** Zadano aktivna faza, kada administrator pozove `otkaziFazu` s obrazloženjem "Izvodac odustao", tada faza ima status Otkazana, stanje fonda se ne mijenja i emitiran je `FazaOtkazana(projektId, fazaId, "Izvodac odustao")`.
- **K22:** Zadano faza je otkazana, kada administrator pozove `potvrdiFazu`, `promijeniCijenu` ili `otkaziFazu` za tu fazu, tada transakcija pada s porukom "Faza je otkazana".
- **K23:** Zadano projekt 5 ne postoji, kada administrator pozove `dodajFazu(5, …)`, tada transakcija pada s porukom "Projekt ne postoji".
- **K24:** Zadano administrator, kada pozove `objaviProjekt` s rokom koji je u prošlosti, tada transakcija pada s porukom "Rok mora biti u buducnosti".
- **K25:** Zadano aktivna faza, kada administrator pozove `otkaziFazu` s praznim obrazloženjem, tada transakcija pada s porukom "Obrazlozenje je obavezno", a faza ostaje Aktivna.

### Dodano nakon kritike
- **K26:** Zadano adresa B nije vlasnik, kada pozove `postaviModul`, tada transakcija pada s porukom "Nisi vlasnik".
- **K27:** Zadano vlasnik, kada pozove `postaviModul` s adresom nula, tada transakcija pada s porukom "Neispravna adresa".
- **K28:** Zadano vlasnik, kada pozove `postaviModul` s adresom običnog novčanika (bez koda), tada transakcija pada s porukom "Modul mora biti ugovor".
- **K29:** Zadano modul je već postavljen, kada vlasnik ponovno pozove `postaviModul`, tada transakcija pada s porukom "Modul je vec postavljen".
- **K30:** Zadano vlasnik, kada pozove `postaviModul(M)` s adresom ugovora modula, tada je emitiran `ModulPostavljen(M)`.
- **K31:** Zadano modul nije postavljen u tokenu, kada adresa A pozove `uplati` s 0,001 ETH, tada transakcija pada s porukom "Samo modul izdaje bodove", a stanje fonda je 0.
- **K32:** Zadano vlasnik, kada pozove `postaviAdministratora(C, true)`, tada je emitiran `AdministratorPromijenjen(C, true)`; kada zatim pozove `postaviAdministratora(C, false)`, tada je emitiran `AdministratorPromijenjen(C, false)`.
- **K33:** Zadano administrator C je dodao fazu (ili joj zadnji promijenio cijenu), kada C pozove `potvrdiFazu` za tu fazu, tada transakcija pada s porukom "Isti administrator ne moze potvrditi"; kada istu fazu potvrdi drugi administrator D, tada isplata uspijeva.
- **K34:** Zadano fond ima 2 ETH, a cijena faze je promijenjena s 1 ETH na 0,7 ETH, kada drugi administrator pozove `potvrdiFazu`, tada izvođač dobiva 0,7 ETH i emitiran je `FazaIsplacena(projektId, fazaId, izvodac, 0,7 ETH)`.
- **K35:** Zadano projekt 5 ne postoji, kada administrator pozove `potvrdiFazu(5, 0)`, `promijeniCijenu(5, 0, …)` ili `otkaziFazu(5, 0, …)`, tada transakcija pada s porukom "Projekt ne postoji".
- **K36:** Zadano adresa nije administrator, kada pozove `potvrdiFazu(99, 99)` za nepostojeći projekt, tada transakcija pada s porukom "Nisi administrator" (ovlast se provjerava prva).
- **K37:** Zadano modul je objavljen s adresom tokena T, kada se pozove `token()`, tada vraća T.

## Izvan opsega
- održavanje grada i ostali troškovi koji nisu faze projekata
- obračun poreza, prireza i mjesečnih naknada (tko koliko duguje, je li platio)
- djelomične isplate za djelomično odrađenu fazu
- promjena izvođača faze
- povrat uplaćenog ETH-a uplatitelju
- blokada potvrde ili bilo kakva posljedica nakon isteka roka; produljenje roka
- izvođač sam podiže isplatu (pull) umjesto automatske isplate
- multisig za vlasnika (pravo rješenje za gubitak ključa u produkciji)
- spaljivanje, trošenje i prodaja SLT bodova
- tečaj ETH/EUR (oracle)
- glasanje građana o projektima s težinom prema SLT (moguća buduća upotreba tokena)
- odobravanje promjena od strane više administratora (M od N, multisig); implementirano je samo načelo četiri oka
- razdoblje javne objave (npr. 72 h) prije potvrde faze
- prijenos vlasništva u dva koraka (Ownable2Step)
- zaštita od kružnog umnožavanja SLT-a (izvođač ponovno uplaćuje primljeni ETH); svako pravilo na lancu zaobilazi se novom adresom, pa je to prihvaćeni rizik
- veza između otkazane faze i zamjenske faze s drugim izvođačem; otkazivanje i ponovno dodavanje je javno vidljivo kroz događaje, ali nije formalno povezano
- sprječavanje prodaje SLT-a zajedno s novčanikom ili ključem (neprenosivost se ne može jamčiti izvan lanca); važno tek za buduće glasanje

## Otvorena pitanja
Trenutno nema otvorenih pitanja.

## Sljedivost
| Funkcija | Kriteriji |
|---|---|
| `postaviAdministratora` | K2, K3, K8, K32 |
| `jeAdministrator` | K3 |
| `postaviModul` | K26, K27, K28, K29, K30 |
| `izdaj` | K1, K6a, K6b, K9, K31 |
| `balanceOf`, `decimals` (ERC-20) | K1, K4 |
| `transfer` (ERC-20) | K4 |
| `transferFrom` (ERC-20) | K5 |
| `renounceOwnership` (Ownable) | K7 |
| `uplati` | K1, K9, K10, K11a, K11b, K31 |
| `objaviProjekt` | K12, K13, K24 |
| `dodajFazu` | K12, K13, K14, K23 |
| `potvrdiFazu` | K12, K15, K16, K17, K22, K33, K34, K35, K36 |
| `promijeniCijenu` | K12, K18, K19, K20, K22, K35 |
| `otkaziFazu` | K12, K21, K22, K25, K35 |
| `projekt`, `faza`, `brojProjekata` | K13, K15 |
| `stanjeFonda` | K9, K15 |
| `token` | K37 |

### Kriterij → test (etapa 4)
| Kriterij | Test (datoteka: ime testa) |
|---|---|
| K1 | `test/SlatinaToken.ts`: K1: uplata 0,005 ETH daje 5 SLT, decimals je 0 |
| K2 | `test/SlatinaToken.ts`: K2: racun koji nije vlasnik ne moze postaviti administratora |
| K3 | `test/SlatinaToken.ts`: K3: vlasnik dodaje i uklanja administratora |
| K4 | `test/SlatinaToken.ts`: K4: transfer pada, salda se ne mijenjaju |
| K5 | `test/SlatinaToken.ts`: K5: transferFrom pada i uz odobrenje |
| K6a | `test/SlatinaToken.ts`: K6a: adresa koja nije modul ni vlasnik ne moze izdavati |
| K6b | `test/SlatinaToken.ts`: K6b: ni vlasnik ne moze izdavati |
| K7 | `test/SlatinaToken.ts`: K7: renounceOwnership pada, vlasnik ostaje isti |
| K8 | `test/SlatinaToken.ts`: K8: administrator ne moze ukloniti drugog administratora |
| K9 | `test/ProofOfProgressModul.ts`: K9: uplata 0,01 ETH puni fond, daje 10 SLT i emitira Uplata |
| K10 | `test/ProofOfProgressModul.ts`: K10: uplata koja nije visekratnik 0,001 ETH pada |
| K11a | `test/ProofOfProgressModul.ts`: K11a: uplata veca od 1 ETH pada |
| K11b | `test/ProofOfProgressModul.ts`: K11b: uplata od 0 ETH pada |
| K12 | `test/ProofOfProgressModul.ts`: K12: racun koji nije administrator ne moze upravljati projektima i fazama |
| K13 | `test/ProofOfProgressModul.ts`: K13: administrator objavljuje projekt i dodaje fazu |
| K14 | `test/ProofOfProgressModul.ts`: K14: faza s cijenom 0 pada |
| K15 | `test/ProofOfProgressModul.ts`: K15: potvrda isplacuje izvodaca, smanjuje fond i emitira FazaIsplacena |
| K16 | `test/ProofOfProgressModul.ts`: K16: isplacena faza ne moze se ponovno potvrditi |
| K17 | `test/ProofOfProgressModul.ts`: K17: potvrda bez dovoljno sredstava pada, faza ostaje Aktivna |
| K18 | `test/ProofOfProgressModul.ts`: K18: promjena cijene mijenja cijenu i emitira staru i novu cijenu s obrazlozenjem |
| K19 | `test/ProofOfProgressModul.ts`: K19: promjena cijene bez obrazlozenja ili na 0 pada |
| K20 | `test/ProofOfProgressModul.ts`: K20: cijena isplacene faze ne moze se promijeniti |
| K21 | `test/ProofOfProgressModul.ts`: K21: otkazivanje oznaci fazu Otkazana, fond se ne mijenja |
| K22 | `test/ProofOfProgressModul.ts`: K22: otkazana faza ne moze se potvrditi, promijeniti ni ponovno otkazati |
| K23 | `test/ProofOfProgressModul.ts`: K23: dodavanje faze nepostojecem projektu pada |
| K24 | `test/ProofOfProgressModul.ts`: K24: projekt s rokom u proslosti pada |
| K25 | `test/ProofOfProgressModul.ts`: K25: otkazivanje bez obrazlozenja pada, faza ostaje Aktivna |
| K26 | `test/SlatinaToken.ts`: K26: racun koji nije vlasnik ne moze postaviti modul |
| K27 | `test/SlatinaToken.ts`: K27: modul ne moze biti adresa nula |
| K28 | `test/SlatinaToken.ts`: K28: modul ne moze biti obican novcanik |
| K29 | `test/SlatinaToken.ts`: K29: modul se postavlja samo jednom |
| K30 | `test/SlatinaToken.ts`: K30: postavljanje modula emitira ModulPostavljen |
| K31 | `test/ProofOfProgressModul.ts`: K31: dok modul nije postavljen u tokenu, uplata pada i fond ostaje 0 |
| K32 | `test/SlatinaToken.ts`: K32: dodavanje i uklanjanje administratora emitira AdministratorPromijenjen |
| K33 | `test/ProofOfProgressModul.ts`: K33: administrator koji je dodao fazu ne moze je potvrditi, drugi moze |
| K33 | `test/ProofOfProgressModul.ts`: K33: administrator koji je zadnji promijenio cijenu ne moze potvrditi |
| K34 | `test/ProofOfProgressModul.ts`: K34: isplacuje se trenutna (promijenjena) cijena |
| K35 | `test/ProofOfProgressModul.ts`: K35: funkcije faze za nepostojeci projekt padaju s 'Projekt ne postoji' |
| K36 | `test/ProofOfProgressModul.ts`: K36: ovlast se provjerava prva (ne-administrator, nepostojeci projekt) |
| K37 | `test/ProofOfProgressModul.ts`: K37: token() vraca adresu tokena |