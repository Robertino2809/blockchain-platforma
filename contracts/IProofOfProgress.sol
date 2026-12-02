// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Sučelje tokena Slatina Token (SLT)
/// @notice Neprenosivi bodovi koji bilježe doprinos fondu. Standardne ERC-20
/// funkcije (balanceOf, transfer, transferFrom, decimals...) i Ownable funkcije
/// (owner, transferOwnership, renounceOwnership) dolaze iz OpenZeppelina u ugovoru.
interface ISlatinaToken {
    /// Emitira se kad vlasnik doda ili ukloni administratora.
    event AdministratorPromijenjen(address indexed adresa, bool aktivan);

    /// Emitira se kad vlasnik postavi adresu modula.
    event ModulPostavljen(address indexed modul);

    /// Uloga: vlasnik
    /// SPEC: K2, K3, K8, K32
    function postaviAdministratora(address adresa, bool aktivan) external;

    /// Uloga: svi (čitanje)
    /// SPEC: K3
    function jeAdministrator(address adresa) external view returns (bool);

    /// Uloga: vlasnik (samo jednom)
    /// SPEC: K26, K27, K28, K29, K30
    function postaviModul(address modul) external;

    /// Uloga: samo modul
    /// SPEC: K1, K6a, K6b, K9, K31
    function izdaj(address primatelj, uint256 kolicina) external;
}

/// @title Sučelje modula Proof of Progress (skupljanje sredstava u ETH)
interface IProofOfProgressModul {
    enum StatusFaze {
        Aktivna,
        Isplacena,
        Otkazana
    }

    event Uplata(address indexed uplatitelj, uint256 iznos, uint256 bodovi);
    event ProjektObjavljen(uint256 indexed projektId, string naziv, uint256 rok);
    event FazaDodana(
        uint256 indexed projektId,
        uint256 indexed fazaId,
        uint256 cijena,
        address indexed izvodac
    );
    event FazaIsplacena(
        uint256 indexed projektId,
        uint256 indexed fazaId,
        address indexed izvodac,
        uint256 iznos
    );
    event CijenaPromijenjena(
        uint256 indexed projektId,
        uint256 indexed fazaId,
        uint256 staraCijena,
        uint256 novaCijena,
        string obrazlozenje
    );
    event FazaOtkazana(uint256 indexed projektId, uint256 indexed fazaId, string obrazlozenje);

    /// Uloga: bilo tko
    /// SPEC: K1, K9, K10, K11a, K11b, K31
    function uplati() external payable;

    /// Uloga: administrator
    /// SPEC: K12, K13, K24
    function objaviProjekt(string calldata naziv, uint256 rok) external returns (uint256 projektId);

    /// Uloga: administrator
    /// SPEC: K12, K13, K14, K23
    function dodajFazu(
        uint256 projektId,
        string calldata opis,
        uint256 cijena,
        address izvodac
    ) external returns (uint256 fazaId);

    /// Uloga: administrator (ne onaj koji je zadnji uređivao fazu)
    /// SPEC: K12, K15, K16, K17, K22, K33, K34, K35, K36
    function potvrdiFazu(uint256 projektId, uint256 fazaId) external;

    /// Uloga: administrator
    /// SPEC: K12, K18, K19, K20, K22, K35
    function promijeniCijenu(
        uint256 projektId,
        uint256 fazaId,
        uint256 novaCijena,
        string calldata obrazlozenje
    ) external;

    /// Uloga: administrator
    /// SPEC: K12, K21, K22, K25, K35
    function otkaziFazu(uint256 projektId, uint256 fazaId, string calldata obrazlozenje) external;

    /// Uloga: svi (čitanje)
    /// SPEC: K13
    function projekt(uint256 projektId)
        external
        view
        returns (string memory naziv, uint256 rok, uint256 brojFaza);

    /// Uloga: svi (čitanje)
    /// SPEC: K13, K15
    function faza(uint256 projektId, uint256 fazaId)
        external
        view
        returns (
            string memory opis,
            uint256 cijena,
            address izvodac,
            StatusFaze status,
            address zadnjiUredio
        );

    /// Uloga: svi (čitanje)
    /// SPEC: K13
    function brojProjekata() external view returns (uint256);

    /// Uloga: svi (čitanje)
    /// SPEC: K9, K15
    function stanjeFonda() external view returns (uint256);

    /// Uloga: svi (čitanje)
    /// SPEC: K37
    function token() external view returns (address);
}