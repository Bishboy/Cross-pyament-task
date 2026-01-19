// Tests for walletSlice (Redux slice)
// These tests check if our Redux actions work correctly

import walletReducer, { 
  createWallet, 
  depositMoney, 
  swapCurrency, 
  sendMoney,
  setError,
  clearError
} from '../walletSlice'


describe('walletSlice', () => {
  const initialState = {
    email: null,
    phone: null,
    balances: { USD: 0, EUR: 0, NGN: 0 },
    transactions: [],
    isLoading: false,
    error: null
  }


  test('should return initial state', () => {
   
    expect(walletReducer(undefined, {})).toEqual(initialState)
  })

  test('should create wallet with email', () => {
    const action = createWallet({ email: 'test@example.com' })
    const newState = walletReducer(initialState, action)
    
    expect(newState.email).toBe('test@example.com')
    expect(newState.phone).toBeNull()
    expect(newState.error).toBeNull()
  })


  test('should create wallet with phone', () => {
    const action = createWallet({ phone: '+1234567890' })
    const newState = walletReducer(initialState, action)
    
    expect(newState.phone).toBe('+1234567890')
    expect(newState.email).toBeNull()
  })


  test('should deposit money and update balance', () => {
    const walletState = walletReducer(initialState, createWallet({ email: 'test@example.com' }))
    
    const depositAction = depositMoney({ currency: 'USD', amount: 100 })
    const newState = walletReducer(walletState, depositAction)
    
    expect(newState.balances.USD).toBe(100)
    expect(newState.transactions).toHaveLength(1)
    expect(newState.transactions[0].type).toBe('deposit')
    expect(newState.transactions[0].amount).toBe(100)
  })


  test('should handle multiple deposits', () => {
    let state = walletReducer(initialState, createWallet({ email: 'test@example.com' }))
    
    state = walletReducer(state, depositMoney({ currency: 'USD', amount: 50 }))
    state = walletReducer(state, depositMoney({ currency: 'USD', amount: 30 }))
    
    expect(state.balances.USD).toBe(80)
    expect(state.transactions).toHaveLength(2)
  })

  test('should swap currency correctly', () => {
    let state = walletReducer(initialState, createWallet({ email: 'test@example.com' }))
    state = walletReducer(state, depositMoney({ currency: 'USD', amount: 100 }))
    
    const swapAction = swapCurrency({
      fromCurrency: 'USD',
      fromAmount: 50,
      toCurrency: 'EUR',
      toAmount: 42.5
    })
    state = walletReducer(state, swapAction)
    
    expect(state.balances.USD).toBe(50)
    expect(state.balances.EUR).toBe(42.5)
    expect(state.transactions).toHaveLength(2)
    expect(state.transactions[0].type).toBe('swap')
  })

  test('should send money and decrease balance', () => {
    let state = walletReducer(initialState, createWallet({ email: 'test@example.com' }))
    state = walletReducer(state, depositMoney({ currency: 'USD', amount: 100 }))
    
    const sendAction = sendMoney({
      currency: 'USD',
      amount: 30,
      recipient: 'recipient@example.com'
    })
    state = walletReducer(state, sendAction)
    
    expect(state.balances.USD).toBe(70)
    expect(state.transactions).toHaveLength(2)
    expect(state.transactions[0].type).toBe('send')
    expect(state.transactions[0].recipient).toBe('recipient@example.com')
  })


  test('should set and clear error', () => {
    // Set an error
    let state = walletReducer(initialState, setError('Something went wrong'))
    expect(state.error).toBe('Something went wrong')
    
    state = walletReducer(state, clearError())
    expect(state.error).toBeNull()
  })
})
