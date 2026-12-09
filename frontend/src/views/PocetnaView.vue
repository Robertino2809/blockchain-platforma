<script setup>
import { ref } from 'vue'
import { formatEther, parseEther } from 'ethers'
import { useWalletStore, porukaGreske } from '@/stores/wallet'

const wallet = useWalletStore()

const saldoSLT = ref('')
const jeAdmin = ref(false)
const stanjeFonda = ref('')
const projekti = ref([])

const iznosUplate = ref('0.001')
const poruka = ref('')
const greska = ref('')
const radi = ref(false)

const STATUSI = ['Aktivna', 'Isplacena', 'Otkazana']

// Spoji novčanik pa učitaj podatke s lanca
async function spoji() {
  await wallet.spoji()
  if (wallet.adresa) await osvjezi()
}

// Čitanje: ne traži potpis i ne košta gas
async function osvjezi() {
  greska.value = ''
  try {
    const token = wallet.token()
    const modul = wallet.modul()
    saldoSLT.value = (await token.balanceOf(wallet.adresa)).toString()
    jeAdmin.value = await token.jeAdministrator(wallet.adresa)
    stanjeFonda.value = formatEther(await modul.stanjeFonda())

    const broj = Number(await modul.brojProjekata())
    const lista = []
    for (let p = 0; p < broj; p++) {
      const pr = await modul.projekt(p)
      const faze = []
      for (let f = 0; f < Number(pr.brojFaza); f++) {
        const fa = await modul.faza(p, f)
        faze.push({
          id: f,
          opis: fa.opis,
          cijena: formatEther(fa.cijena),
          izvodac: fa.izvodac,
          status: STATUSI[Number(fa.status)],
        })
      }
      lista.push({
        id: p,
        naziv: pr.naziv,
        rok: new Date(Number(pr.rok) * 1000).toLocaleDateString('hr-HR'),
        faze,
      })
    }
    projekti.value = lista
  } catch (e) {
    greska.value = porukaGreske(e)
  }
}

// Pisanje: traži potpis u MetaMasku i čeka potvrdu transakcije
async function posalji(opis, akcija) {
  poruka.value = ''
  greska.value = ''
  radi.value = true
  try {
    const tx = await akcija()
    await tx.wait()
    poruka.value = `${opis} uspjela (transakcija ${tx.hash.slice(0, 10)}...)`
    await osvjezi()
  } catch (e) {
    // Ako ugovor odbije transakciju, poruka iz require je u e.reason
    greska.value = porukaGreske(e)
  } finally {
    radi.value = false
  }
}

// K9: uplata u fond, uplatitelj dobiva SLT
function uplati() {
  return posalji('Uplata', () => wallet.modul().uplati({ value: parseEther(iznosUplate.value) }))
}

// K15, K33: potvrda faze i isplata izvođaču
function potvrdi(projektId, fazaId) {
  return posalji('Potvrda faze', () => wallet.modul().potvrdiFazu(projektId, fazaId))
}
</script>

<template>
  <section>
    <h2>Novčanik</h2>
    <button v-if="!wallet.adresa" @click="spoji">Spoji MetaMask</button>
    <div v-else>
      <p class="mali">Adresa: {{ wallet.adresa }}</p>
      <p>Moji bodovi: <strong>{{ saldoSLT }} SLT</strong></p>
      <p>Uloga: {{ jeAdmin ? 'administrator' : 'građanin' }}</p>
      <button @click="osvjezi" :disabled="radi">Osvježi</button>
    </div>
    <p v-if="wallet.greska" class="greska">{{ wallet.greska }}</p>
  </section>

  <template v-if="wallet.adresa">
    <section>
      <h2>Gradski fond</h2>
      <p>Stanje fonda: <strong>{{ stanjeFonda }} ETH</strong></p>
      <div class="red">
        <input v-model="iznosUplate" /> ETH
        <button @click="uplati" :disabled="radi">Uplati</button>
      </div>
      <p class="mali">1 SLT za svakih 0,001 ETH, najviše 1 ETH po uplati.</p>
    </section>

    <p v-if="poruka" class="uspjeh">{{ poruka }}</p>
    <p v-if="greska" class="greska">Ugovor je odbio: {{ greska }}</p>

    <section v-for="p in projekti" :key="p.id">
      <h2>{{ p.naziv }}</h2>
      <p class="mali">Projekt #{{ p.id }} · rok: {{ p.rok }}</p>
      <table>
        <thead>
          <tr><th>Faza</th><th>Cijena</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="f in p.faze" :key="f.id">
            <td>{{ f.opis }}<div class="mali">{{ f.izvodac }}</div></td>
            <td>{{ f.cijena }} ETH</td>
            <td>{{ f.status }}</td>
            <td>
              <button v-if="f.status === 'Aktivna'" @click="potvrdi(p.id, f.id)" :disabled="radi">
                Potvrdi i isplati
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
    <section v-if="projekti.length === 0"><p>Još nema objavljenih projekata.</p></section>
  </template>
</template>
