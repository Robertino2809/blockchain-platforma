// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./IProofOfProgress.sol";

/// @title Slatina Token (SLT)
/// @notice Neprenosivi bodovi koji bilježe doprinos gradskom fondu.
/// Izdaje ih samo modul, automatski pri uplati (1 SLT = 0,001 ETH).
contract SlatinaToken is ERC20, Ownable, ISlatinaToken {
    // Adresa -> je li administrator
    mapping(address => bool) private _administratori;

    // Jedini ugovor koji smije izdavati SLT; postavlja se samo jednom
    address private _modul;

    constructor() ERC20("Slatina Token", "SLT") Ownable(msg.sender) {}

    // Vlastita provjera vlasnika, da poruka bude "Nisi vlasnik" kao u SPEC-u
    // (onlyOwner iz OpenZeppelina baca custom error bez teksta).
    modifier samoVlasnik() {
        require(msg.sender == owner(), "Nisi vlasnik");
        _;
    }

    // ---------- Uloge ----------

    // K2, K3, K8, K32
    function postaviAdministratora(address adresa, bool aktivan) external samoVlasnik {
        require(adresa != address(0), "Neispravna adresa");
        _administratori[adresa] = aktivan;
        emit AdministratorPromijenjen(adresa, aktivan);
    }

    // K3
    function jeAdministrator(address adresa) external view returns (bool) {
        return _administratori[adresa];
    }

    // K26, K27, K28, K29, K30
    function postaviModul(address modul) external samoVlasnik {
        require(_modul == address(0), "Modul je vec postavljen");
        require(modul != address(0), "Neispravna adresa");
        require(modul.code.length > 0, "Modul mora biti ugovor");
        _modul = modul;
        emit ModulPostavljen(modul);
    }

    // ---------- Izdavanje ----------

    // K1, K6a, K6b, K9, K31
    function izdaj(address primatelj, uint256 kolicina) external {
        require(msg.sender == _modul, "Samo modul izdaje bodove");
        _mint(primatelj, kolicina);
    }

    // ---------- Odluke iz SPEC-a koje mijenjaju standardni ERC-20 / Ownable ----------

    // K1: bodovi su cijeli brojevi
    function decimals() public pure override returns (uint8) {
        return 0;
    }

    // K4: token nije prenosiv
    function transfer(address, uint256) public pure override returns (bool) {
        revert("Token nije prenosiv");
    }

    // K5: token nije prenosiv ni preko odobrenja
    function transferFrom(address, address, uint256) public pure override returns (bool) {
        revert("Token nije prenosiv");
    }

    // K7: odricanje od vlasništva bi zauvijek zaključalo upravljanje administratorima
    function renounceOwnership() public pure override {
        revert("Odricanje nije dopusteno");
    }
}