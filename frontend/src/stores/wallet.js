import { ref } from 'vue'
import { defineStore } from 'pinia'
import { BrowserProvider, Contract } from 'ethers'
import { TOKEN_ADRESA, TOKEN_ABI, MODUL_ADRESA, MODUL_ABI } from '@/contracts'

const SEPOLIA_CHAIN_ID = 11155111n

export const useWalletStore = defineStore('wallet', () => {
  const adresa = ref('')
  const greska = ref('')
  let signer = null

  // Spajanje na MetaMask i provjera da je odabrana Sepolia
  async function spoji() {
    greska.value = ''
    try {
      if (!window.ethereum) throw new Error('MetaMask nije instaliran')
      const provider = new BrowserProvider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const mreza = await provider.getNetwork()
      if (mreza.chainId !== SEPOLIA_CHAIN_ID) throw new Error('Prebaci MetaMask na mrezu Sepolia')
      signer = await provider.getSigner()
      adresa.value = await signer.getAddress()
    } catch (e) {
      greska.value = porukaGreske(e)
    }
  }

  function token() {
    return new Contract(TOKEN_ADRESA, TOKEN_ABI, signer)
  }

  function modul() {
    return new Contract(MODUL_ADRESA, MODUL_ABI, signer)
  }

  return { adresa, greska, spoji, token, modul }
})

// Iz greške koju vrati ethers izvuci poruku iz require u ugovoru ("Nisi administrator"...)
export function porukaGreske(e) {
  return e?.reason || e?.shortMessage || e?.message || String(e)
}
