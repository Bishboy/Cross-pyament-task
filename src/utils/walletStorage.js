const STORAGE_KEY = 'wallet-offline-cache'

export const loadWalletState = () => {
  if (typeof localStorage === 'undefined') return null
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export const persistWalletState = (state) => {
  if (typeof localStorage === 'undefined') return
  try {
    const { email, phone, balances, transactions } = state
    const minimalState = { email, phone, balances, transactions }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(minimalState))
  } catch {
    // ignore
  }
}
