// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./IProofOfProgress.sol";

/// @title Proof of Progress: gradski fond s isplatom po fazama
/// @notice Građani i grad uplaćuju ETH u zajednički fond i za to dobivaju SLT.
/// Izvođač dobiva cijenu faze tek kad drugi administrator potvrdi fazu.
contract ProofOfProgressModul is IProofOfProgressModul {
    // 1 SLT za svakih 0,001 ETH
    uint256 private constant CIJENA_BODA = 0.001 ether;
    uint256 private constant NAJVECA_UPLATA = 1 ether;

    struct Faza {
        string opis;
        uint256 cijena;
        address izvodac;
        StatusFaze status;
        address zadnjiUredio; // tko je dodao fazu ili joj zadnji promijenio cijenu
    }

    struct Projekt {
        string naziv;
        uint256 rok;
        Faza[] faze;
    }

    // Token se koristi samo kroz sučelje
    ISlatinaToken private immutable _token;

    // id projekta = indeks u nizu
    Projekt[] private _projekti;

    constructor(address tokenAdresa) {
        _token = ISlatinaToken(tokenAdresa);
    }

    // Administratore vodi token; modul samo pita token
    modifier samoAdministrator() {
        require(_token.jeAdministrator(msg.sender), "Nisi administrator");
        _;
    }

    // ---------- Uplate ----------

    // K1, K9, K10, K11a, K11b, K31
    function uplati() external payable {
        require(
            msg.value >= CIJENA_BODA && msg.value <= NAJVECA_UPLATA,
            "Uplata mora biti od 0.001 do 1 ETH"
        );
        require(msg.value % CIJENA_BODA == 0, "Uplata mora biti visekratnik 0.001 ETH");

        uint256 bodovi = msg.value / CIJENA_BODA;
        _token.izdaj(msg.sender, bodovi);
        emit Uplata(msg.sender, msg.value, bodovi);
    }

    // ---------- Projekti i faze ----------

    // K12, K13, K24
    function objaviProjekt(string calldata naziv, uint256 rok)
        external
        samoAdministrator
        returns (uint256 projektId)
    {
        require(bytes(naziv).length > 0, "Naziv je obavezan");
        require(rok > block.timestamp, "Rok mora biti u buducnosti");

        projektId = _projekti.length;
        Projekt storage p = _projekti.push();
        p.naziv = naziv;
        p.rok = rok;
        emit ProjektObjavljen(projektId, naziv, rok);
    }

    // K12, K13, K14, K23
    function dodajFazu(
        uint256 projektId,
        string calldata opis,
        uint256 cijena,
        address izvodac
    ) external samoAdministrator returns (uint256 fazaId) {
        Projekt storage p = _projekt(projektId);
        require(cijena > 0, "Cijena mora biti veca od 0");
        require(izvodac != address(0), "Neispravna adresa");

        fazaId = p.faze.length;
        p.faze.push(
            Faza({
                opis: opis,
                cijena: cijena,
                izvodac: izvodac,
                status: StatusFaze.Aktivna,
                zadnjiUredio: msg.sender
            })
        );
        emit FazaDodana(projektId, fazaId, cijena, izvodac);
    }

    // K12, K15, K16, K17, K22, K33, K34, K35, K36
    function potvrdiFazu(uint256 projektId, uint256 fazaId) external samoAdministrator {
        Faza storage f = _faza(projektId, fazaId);
        _provjeriAktivnu(f);
        require(f.zadnjiUredio != msg.sender, "Isti administrator ne moze potvrditi");
        require(address(this).balance >= f.cijena, "Nema dovoljno sredstava");

        // Checks-effects-interactions: prvo označi isplaćenom, tek onda šalji ETH
        f.status = StatusFaze.Isplacena;
        (bool uspjelo, ) = f.izvodac.call{value: f.cijena}("");
        require(uspjelo, "Isplata nije uspjela");

        emit FazaIsplacena(projektId, fazaId, f.izvodac, f.cijena);
    }

    // K12, K18, K19, K20, K22, K35
    function promijeniCijenu(
        uint256 projektId,
        uint256 fazaId,
        uint256 novaCijena,
        string calldata obrazlozenje
    ) external samoAdministrator {
        Faza storage f = _faza(projektId, fazaId);
        _provjeriAktivnu(f);
        require(novaCijena > 0, "Cijena mora biti veca od 0");
        require(bytes(obrazlozenje).length > 0, "Obrazlozenje je obavezno");

        uint256 staraCijena = f.cijena;
        f.cijena = novaCijena;
        f.zadnjiUredio = msg.sender;
        emit CijenaPromijenjena(projektId, fazaId, staraCijena, novaCijena, obrazlozenje);
    }

    // K12, K21, K22, K25, K35
    function otkaziFazu(uint256 projektId, uint256 fazaId, string calldata obrazlozenje)
        external
        samoAdministrator
    {
        Faza storage f = _faza(projektId, fazaId);
        _provjeriAktivnu(f);
        require(bytes(obrazlozenje).length > 0, "Obrazlozenje je obavezno");

        f.status = StatusFaze.Otkazana;
        emit FazaOtkazana(projektId, fazaId, obrazlozenje);
    }

    // ---------- Čitanje ----------

    // K13
    function projekt(uint256 projektId)
        external
        view
        returns (string memory naziv, uint256 rok, uint256 brojFaza)
    {
        Projekt storage p = _projekt(projektId);
        return (p.naziv, p.rok, p.faze.length);
    }

    // K13, K15
    function faza(uint256 projektId, uint256 fazaId)
        external
        view
        returns (
            string memory opis,
            uint256 cijena,
            address izvodac,
            StatusFaze status,
            address zadnjiUredio
        )
    {
        Faza storage f = _faza(projektId, fazaId);
        return (f.opis, f.cijena, f.izvodac, f.status, f.zadnjiUredio);
    }

    // K13
    function brojProjekata() external view returns (uint256) {
        return _projekti.length;
    }

    // K9, K15
    function stanjeFonda() external view returns (uint256) {
        return address(this).balance;
    }

    // K37
    function token() external view returns (address) {
        return address(_token);
    }

    // ---------- Pomoćne funkcije ----------

    // Redoslijed provjera iz SPEC-a: postojanje projekta -> postojanje faze -> status
    function _projekt(uint256 projektId) private view returns (Projekt storage) {
        require(projektId < _projekti.length, "Projekt ne postoji");
        return _projekti[projektId];
    }

    function _faza(uint256 projektId, uint256 fazaId) private view returns (Faza storage) {
        Projekt storage p = _projekt(projektId);
        require(fazaId < p.faze.length, "Faza ne postoji");
        return p.faze[fazaId];
    }

    function _provjeriAktivnu(Faza storage f) private view {
        require(f.status != StatusFaze.Isplacena, "Faza je vec isplacena");
        require(f.status != StatusFaze.Otkazana, "Faza je otkazana");
    }
}