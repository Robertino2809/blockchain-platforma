import { expect } from "chai";
import { network } from "hardhat";

const { ethers, networkHelpers } = await network.connect();

const ETH = (iznos: string) => ethers.parseEther(iznos);
const DAN = 24 * 60 * 60;

describe("ProofOfProgressModul", function () {
  // Početno stanje: token i modul povezani, dva administratora (zbog četiri oka)
  async function postavi() {
    const [vlasnik, admin1, admin2, gradjanin, izvodac, drugi] = await ethers.getSigners();
    const token = await ethers.deployContract("SlatinaToken");
    const modul = await ethers.deployContract("ProofOfProgressModul", [await token.getAddress()]);
    await token.postaviModul(await modul.getAddress());
    await token.postaviAdministratora(admin1.address, true);
    await token.postaviAdministratora(admin2.address, true);
    return { token, modul, vlasnik, admin1, admin2, gradjanin, izvodac, drugi };
  }

  // Uz osnovno stanje: projekt 0 s fazom 0 (1 ETH) koju je dodao admin1
  async function postaviSFazom() {
    const s = await postavi();
    const rok = (await networkHelpers.time.latest()) + 30 * DAN;
    await s.modul.connect(s.admin1).objaviProjekt("Glavna ulica", rok);
    await s.modul.connect(s.admin1).dodajFazu(0, "Skidanje asfalta", ETH("1"), s.izvodac.address);
    return { ...s, rok };
  }

  // Uz projekt s fazom: fond ima 2 ETH
  async function postaviSFondom() {
    const s = await postaviSFazom();
    await s.modul.connect(s.gradjanin).uplati({ value: ETH("1") });
    await s.modul.connect(s.gradjanin).uplati({ value: ETH("1") });
    return s;
  }

  // ---------- Uplate ----------

  it("K9: uplata 0,01 ETH puni fond, daje 10 SLT i emitira Uplata", async function () {
    const { token, modul, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(modul.connect(gradjanin).uplati({ value: ETH("0.01") }))
      .to.emit(modul, "Uplata")
      .withArgs(gradjanin.address, ETH("0.01"), 10n);
    expect(await modul.stanjeFonda()).to.equal(ETH("0.01"));
    expect(await token.balanceOf(gradjanin.address)).to.equal(10n);
  });

  it("K10: uplata koja nije visekratnik 0,001 ETH pada", async function () {
    const { token, modul, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(
      modul.connect(gradjanin).uplati({ value: ETH("0.0015") }),
    ).to.be.revertedWith("Uplata mora biti visekratnik 0.001 ETH");
    expect(await modul.stanjeFonda()).to.equal(0n);
    expect(await token.balanceOf(gradjanin.address)).to.equal(0n);
  });

  it("K11a: uplata veca od 1 ETH pada", async function () {
    const { modul, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(
      modul.connect(gradjanin).uplati({ value: ETH("1.001") }),
    ).to.be.revertedWith("Uplata mora biti od 0.001 do 1 ETH");
  });

  it("K11b: uplata od 0 ETH pada", async function () {
    const { modul, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(modul.connect(gradjanin).uplati({ value: 0 })).to.be.revertedWith(
      "Uplata mora biti od 0.001 do 1 ETH",
    );
  });

  it("K31: dok modul nije postavljen u tokenu, uplata pada i fond ostaje 0", async function () {
    const [, , , gradjanin] = await ethers.getSigners();
    const token = await ethers.deployContract("SlatinaToken");
    const modul = await ethers.deployContract("ProofOfProgressModul", [await token.getAddress()]);
    await expect(
      modul.connect(gradjanin).uplati({ value: ETH("0.001") }),
    ).to.be.revertedWith("Samo modul izdaje bodove");
    expect(await modul.stanjeFonda()).to.equal(0n);
  });

  // ---------- Ovlasti ----------

  it("K12: racun koji nije administrator ne moze upravljati projektima i fazama", async function () {
    const { modul, drugi, rok } = await networkHelpers.loadFixture(postaviSFazom);
    const m = modul.connect(drugi);
    await expect(m.objaviProjekt("X", rok)).to.be.revertedWith("Nisi administrator");
    await expect(m.dodajFazu(0, "X", ETH("1"), drugi.address)).to.be.revertedWith(
      "Nisi administrator",
    );
    await expect(m.potvrdiFazu(0, 0)).to.be.revertedWith("Nisi administrator");
    await expect(m.promijeniCijenu(0, 0, ETH("2"), "X")).to.be.revertedWith(
      "Nisi administrator",
    );
    await expect(m.otkaziFazu(0, 0, "X")).to.be.revertedWith("Nisi administrator");
  });

  it("K36: ovlast se provjerava prva (ne-administrator, nepostojeci projekt)", async function () {
    const { modul, drugi } = await networkHelpers.loadFixture(postavi);
    await expect(modul.connect(drugi).potvrdiFazu(99, 99)).to.be.revertedWith(
      "Nisi administrator",
    );
  });

  // ---------- Projekti i faze ----------

  it("K13: administrator objavljuje projekt i dodaje fazu", async function () {
    const { modul, admin1, izvodac } = await networkHelpers.loadFixture(postavi);
    const rok = (await networkHelpers.time.latest()) + 30 * DAN;

    await expect(modul.connect(admin1).objaviProjekt("Glavna ulica", rok))
      .to.emit(modul, "ProjektObjavljen")
      .withArgs(0n, "Glavna ulica", rok);
    await expect(
      modul.connect(admin1).dodajFazu(0, "Skidanje asfalta", ETH("1"), izvodac.address),
    )
      .to.emit(modul, "FazaDodana")
      .withArgs(0n, 0n, ETH("1"), izvodac.address);

    expect(await modul.brojProjekata()).to.equal(1n);
    const p = await modul.projekt(0);
    expect(p.naziv).to.equal("Glavna ulica");
    expect(p.rok).to.equal(BigInt(rok));
    expect(p.brojFaza).to.equal(1n);
    const f = await modul.faza(0, 0);
    expect(f.cijena).to.equal(ETH("1"));
    expect(f.izvodac).to.equal(izvodac.address);
    expect(f.status).to.equal(0n); // Aktivna
  });

  it("K14: faza s cijenom 0 pada", async function () {
    const { modul, admin1, izvodac } = await networkHelpers.loadFixture(postaviSFazom);
    await expect(
      modul.connect(admin1).dodajFazu(0, "X", 0, izvodac.address),
    ).to.be.revertedWith("Cijena mora biti veca od 0");
  });

  it("K23: dodavanje faze nepostojecem projektu pada", async function () {
    const { modul, admin1, izvodac } = await networkHelpers.loadFixture(postaviSFazom);
    await expect(
      modul.connect(admin1).dodajFazu(5, "X", ETH("1"), izvodac.address),
    ).to.be.revertedWith("Projekt ne postoji");
  });

  it("K24: projekt s rokom u proslosti pada", async function () {
    const { modul, admin1 } = await networkHelpers.loadFixture(postavi);
    const prosli = (await networkHelpers.time.latest()) - DAN;
    await expect(modul.connect(admin1).objaviProjekt("X", prosli)).to.be.revertedWith(
      "Rok mora biti u buducnosti",
    );
  });

  it("K35: funkcije faze za nepostojeci projekt padaju s 'Projekt ne postoji'", async function () {
    const { modul, admin2 } = await networkHelpers.loadFixture(postaviSFazom);
    const m = modul.connect(admin2);
    await expect(m.potvrdiFazu(5, 0)).to.be.revertedWith("Projekt ne postoji");
    await expect(m.promijeniCijenu(5, 0, ETH("1"), "X")).to.be.revertedWith(
      "Projekt ne postoji",
    );
    await expect(m.otkaziFazu(5, 0, "X")).to.be.revertedWith("Projekt ne postoji");
  });

  // ---------- Potvrda i isplata ----------

  it("K15: potvrda isplacuje izvodaca, smanjuje fond i emitira FazaIsplacena", async function () {
    const { modul, admin2, izvodac } = await networkHelpers.loadFixture(postaviSFondom);
    const prije = await ethers.provider.getBalance(izvodac.address);

    await expect(modul.connect(admin2).potvrdiFazu(0, 0))
      .to.emit(modul, "FazaIsplacena")
      .withArgs(0n, 0n, izvodac.address, ETH("1"));

    expect((await ethers.provider.getBalance(izvodac.address)) - prije).to.equal(ETH("1"));
    expect(await modul.stanjeFonda()).to.equal(ETH("1"));
    expect((await modul.faza(0, 0)).status).to.equal(1n); // Isplacena
  });

  it("K16: isplacena faza ne moze se ponovno potvrditi", async function () {
    const { modul, admin2, izvodac } = await networkHelpers.loadFixture(postaviSFondom);
    await modul.connect(admin2).potvrdiFazu(0, 0);
    const prije = await ethers.provider.getBalance(izvodac.address);
    await expect(modul.connect(admin2).potvrdiFazu(0, 0)).to.be.revertedWith(
      "Faza je vec isplacena",
    );
    expect(await ethers.provider.getBalance(izvodac.address)).to.equal(prije);
  });

  it("K17: potvrda bez dovoljno sredstava pada, faza ostaje Aktivna", async function () {
    const { modul, admin2, gradjanin } = await networkHelpers.loadFixture(postaviSFazom);
    await modul.connect(gradjanin).uplati({ value: ETH("0.5") });
    await expect(modul.connect(admin2).potvrdiFazu(0, 0)).to.be.revertedWith(
      "Nema dovoljno sredstava",
    );
    expect((await modul.faza(0, 0)).status).to.equal(0n);
  });

  it("K33: administrator koji je dodao fazu ne moze je potvrditi, drugi moze", async function () {
    const { modul, admin1, admin2 } = await networkHelpers.loadFixture(postaviSFondom);
    await expect(modul.connect(admin1).potvrdiFazu(0, 0)).to.be.revertedWith(
      "Isti administrator ne moze potvrditi",
    );
    await expect(modul.connect(admin2).potvrdiFazu(0, 0)).to.emit(modul, "FazaIsplacena");
  });

  it("K33: administrator koji je zadnji promijenio cijenu ne moze potvrditi", async function () {
    const { modul, admin1, admin2 } = await networkHelpers.loadFixture(postaviSFondom);
    await modul.connect(admin2).promijeniCijenu(0, 0, ETH("1.2"), "Poskupljenje asfalta");
    await expect(modul.connect(admin2).potvrdiFazu(0, 0)).to.be.revertedWith(
      "Isti administrator ne moze potvrditi",
    );
    await expect(modul.connect(admin1).potvrdiFazu(0, 0)).to.emit(modul, "FazaIsplacena");
  });

  it("K34: isplacuje se trenutna (promijenjena) cijena", async function () {
    const { modul, admin1, admin2, izvodac } = await networkHelpers.loadFixture(postaviSFondom);
    await modul.connect(admin1).promijeniCijenu(0, 0, ETH("0.7"), "Jeftiniji materijal");
    const prije = await ethers.provider.getBalance(izvodac.address);
    await expect(modul.connect(admin2).potvrdiFazu(0, 0))
      .to.emit(modul, "FazaIsplacena")
      .withArgs(0n, 0n, izvodac.address, ETH("0.7"));
    expect((await ethers.provider.getBalance(izvodac.address)) - prije).to.equal(ETH("0.7"));
  });

  // ---------- Promjena cijene ----------

  it("K18: promjena cijene mijenja cijenu i emitira staru i novu cijenu s obrazlozenjem", async function () {
    const { modul, admin2 } = await networkHelpers.loadFixture(postaviSFazom);
    await expect(
      modul.connect(admin2).promijeniCijenu(0, 0, ETH("1.2"), "Poskupljenje asfalta"),
    )
      .to.emit(modul, "CijenaPromijenjena")
      .withArgs(0n, 0n, ETH("1"), ETH("1.2"), "Poskupljenje asfalta");
    expect((await modul.faza(0, 0)).cijena).to.equal(ETH("1.2"));
  });

  it("K19: promjena cijene bez obrazlozenja ili na 0 pada", async function () {
    const { modul, admin2 } = await networkHelpers.loadFixture(postaviSFazom);
    await expect(
      modul.connect(admin2).promijeniCijenu(0, 0, ETH("1.2"), ""),
    ).to.be.revertedWith("Obrazlozenje je obavezno");
    await expect(
      modul.connect(admin2).promijeniCijenu(0, 0, 0, "Razlog"),
    ).to.be.revertedWith("Cijena mora biti veca od 0");
  });

  it("K20: cijena isplacene faze ne moze se promijeniti", async function () {
    const { modul, admin1, admin2 } = await networkHelpers.loadFixture(postaviSFondom);
    await modul.connect(admin2).potvrdiFazu(0, 0);
    await expect(
      modul.connect(admin1).promijeniCijenu(0, 0, ETH("2"), "Razlog"),
    ).to.be.revertedWith("Faza je vec isplacena");
  });

  // ---------- Otkazivanje ----------

  it("K21: otkazivanje oznaci fazu Otkazana, fond se ne mijenja", async function () {
    const { modul, admin2 } = await networkHelpers.loadFixture(postaviSFondom);
    const fondPrije = await modul.stanjeFonda();
    await expect(modul.connect(admin2).otkaziFazu(0, 0, "Izvodac odustao"))
      .to.emit(modul, "FazaOtkazana")
      .withArgs(0n, 0n, "Izvodac odustao");
    expect((await modul.faza(0, 0)).status).to.equal(2n); // Otkazana
    expect(await modul.stanjeFonda()).to.equal(fondPrije);
  });

  it("K22: otkazana faza ne moze se potvrditi, promijeniti ni ponovno otkazati", async function () {
    const { modul, admin1, admin2 } = await networkHelpers.loadFixture(postaviSFondom);
    await modul.connect(admin1).otkaziFazu(0, 0, "Izvodac odustao");
    await expect(modul.connect(admin2).potvrdiFazu(0, 0)).to.be.revertedWith(
      "Faza je otkazana",
    );
    await expect(
      modul.connect(admin2).promijeniCijenu(0, 0, ETH("2"), "Razlog"),
    ).to.be.revertedWith("Faza je otkazana");
    await expect(modul.connect(admin2).otkaziFazu(0, 0, "Opet")).to.be.revertedWith(
      "Faza je otkazana",
    );
  });

  it("K25: otkazivanje bez obrazlozenja pada, faza ostaje Aktivna", async function () {
    const { modul, admin2 } = await networkHelpers.loadFixture(postaviSFazom);
    await expect(modul.connect(admin2).otkaziFazu(0, 0, "")).to.be.revertedWith(
      "Obrazlozenje je obavezno",
    );
    expect((await modul.faza(0, 0)).status).to.equal(0n);
  });

  // ---------- Čitanje ----------

  it("K37: token() vraca adresu tokena", async function () {
    const { token, modul } = await networkHelpers.loadFixture(postavi);
    expect(await modul.token()).to.equal(await token.getAddress());
  });
});