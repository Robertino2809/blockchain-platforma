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
- **Gas Used:** 21,000
- **Gas Price:** 1.50000001 Gwei
- **Fee:** 0.00003150000021 ETH
- **Provjera:** 21 000 × 1.50000001 Gwei = 31,500.00021 Gwei = 0.00003150000021 ETH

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