import { expect } from "chai";
import { network } from "hardhat";

const { ethers, networkHelpers } = await network.connect();

describe("SlatinaToken", function () {
  // Zajedničko početno stanje: token, modul povezan s tokenom, jedan administrator
  async function postavi() {
    const [vlasnik, admin, gradjanin, drugi] = await ethers.getSigners();
    const token = await ethers.deployContract("SlatinaToken");
    const modul = await ethers.deployContract("ProofOfProgressModul", [await token.getAddress()]);
    await token.postaviModul(await modul.getAddress());
    await token.postaviAdministratora(admin.address, true);
    return { token, modul, vlasnik, admin, gradjanin, drugi };
  }

  // Token bez postavljenog modula (za kriterije o postaviModul)
  async function postaviBezModula() {
    const [vlasnik, admin, gradjanin, drugi] = await ethers.getSigners();
    const token = await ethers.deployContract("SlatinaToken");
    const modul = await ethers.deployContract("ProofOfProgressModul", [await token.getAddress()]);
    return { token, modul, vlasnik, admin, gradjanin, drugi };
  }

  it("K1: uplata 0,005 ETH daje 5 SLT, decimals je 0", async function () {
    const { token, modul, gradjanin } = await networkHelpers.loadFixture(postavi);
    await modul.connect(gradjanin).uplati({ value: ethers.parseEther("0.005") });
    expect(await token.balanceOf(gradjanin.address)).to.equal(5n);
    expect(await token.decimals()).to.equal(0n);
  });

  it("K2: racun koji nije vlasnik ne moze postaviti administratora", async function () {
    const { token, drugi, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(
      token.connect(drugi).postaviAdministratora(gradjanin.address, true),
    ).to.be.revertedWith("Nisi vlasnik");
  });

  it("K3: vlasnik dodaje i uklanja administratora", async function () {
    const { token, drugi } = await networkHelpers.loadFixture(postavi);
    await token.postaviAdministratora(drugi.address, true);
    expect(await token.jeAdministrator(drugi.address)).to.equal(true);
    await token.postaviAdministratora(drugi.address, false);
    expect(await token.jeAdministrator(drugi.address)).to.equal(false);
  });

  it("K4: transfer pada, salda se ne mijenjaju", async function () {
    const { token, modul, gradjanin, drugi } = await networkHelpers.loadFixture(postavi);
    await modul.connect(gradjanin).uplati({ value: ethers.parseEther("0.005") });
    await expect(token.connect(gradjanin).transfer(drugi.address, 1)).to.be.revertedWith(
      "Token nije prenosiv",
    );
    expect(await token.balanceOf(gradjanin.address)).to.equal(5n);
    expect(await token.balanceOf(drugi.address)).to.equal(0n);
  });

  it("K5: transferFrom pada i uz odobrenje", async function () {
    const { token, modul, gradjanin, drugi } = await networkHelpers.loadFixture(postavi);
    await modul.connect(gradjanin).uplati({ value: ethers.parseEther("0.005") });
    await token.connect(gradjanin).approve(drugi.address, 5);
    await expect(
      token.connect(drugi).transferFrom(gradjanin.address, drugi.address, 1),
    ).to.be.revertedWith("Token nije prenosiv");
  });

  it("K6a: adresa koja nije modul ni vlasnik ne moze izdavati", async function () {
    const { token, drugi, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(token.connect(drugi).izdaj(gradjanin.address, 10)).to.be.revertedWith(
      "Samo modul izdaje bodove",
    );
  });

  it("K6b: ni vlasnik ne moze izdavati", async function () {
    const { token, gradjanin } = await networkHelpers.loadFixture(postavi);
    await expect(token.izdaj(gradjanin.address, 10)).to.be.revertedWith(
      "Samo modul izdaje bodove",
    );
  });

  it("K7: renounceOwnership pada, vlasnik ostaje isti", async function () {
    const { token, vlasnik } = await networkHelpers.loadFixture(postavi);
    await expect(token.renounceOwnership()).to.be.revertedWith("Odricanje nije dopusteno");
    expect(await token.owner()).to.equal(vlasnik.address);
  });

  it("K8: administrator ne moze ukloniti drugog administratora", async function () {
    const { token, admin, drugi } = await networkHelpers.loadFixture(postavi);
    await token.postaviAdministratora(drugi.address, true);
    await expect(
      token.connect(admin).postaviAdministratora(drugi.address, false),
    ).to.be.revertedWith("Nisi vlasnik");
    expect(await token.jeAdministrator(drugi.address)).to.equal(true);
  });

  it("K26: racun koji nije vlasnik ne moze postaviti modul", async function () {
    const { token, modul, drugi } = await networkHelpers.loadFixture(postaviBezModula);
    await expect(
      token.connect(drugi).postaviModul(await modul.getAddress()),
    ).to.be.revertedWith("Nisi vlasnik");
  });

  it("K27: modul ne moze biti adresa nula", async function () {
    const { token } = await networkHelpers.loadFixture(postaviBezModula);
    await expect(token.postaviModul(ethers.ZeroAddress)).to.be.revertedWith(
      "Neispravna adresa",
    );
  });

  it("K28: modul ne moze biti obican novcanik", async function () {
    const { token, drugi } = await networkHelpers.loadFixture(postaviBezModula);
    await expect(token.postaviModul(drugi.address)).to.be.revertedWith(
      "Modul mora biti ugovor",
    );
  });

  it("K29: modul se postavlja samo jednom", async function () {
    const { token, modul } = await networkHelpers.loadFixture(postavi);
    await expect(token.postaviModul(await modul.getAddress())).to.be.revertedWith(
      "Modul je vec postavljen",
    );
  });

  it("K30: postavljanje modula emitira ModulPostavljen", async function () {
    const { token, modul } = await networkHelpers.loadFixture(postaviBezModula);
    const adresaModula = await modul.getAddress();
    await expect(token.postaviModul(adresaModula))
      .to.emit(token, "ModulPostavljen")
      .withArgs(adresaModula);
  });

  it("K32: dodavanje i uklanjanje administratora emitira AdministratorPromijenjen", async function () {
    const { token, drugi } = await networkHelpers.loadFixture(postavi);
    await expect(token.postaviAdministratora(drugi.address, true))
      .to.emit(token, "AdministratorPromijenjen")
      .withArgs(drugi.address, true);
    await expect(token.postaviAdministratora(drugi.address, false))
      .to.emit(token, "AdministratorPromijenjen")
      .withArgs(drugi.address, false);
  });
});