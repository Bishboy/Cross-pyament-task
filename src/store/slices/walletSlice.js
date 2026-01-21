// This file creates a "slice" for managing wallet data
// Think of a slice as a section of our Redux store that handles one type of data

import { createSlice } from '@reduxjs/toolkit'
import { loadWalletState, persistWalletState } from '../../utils/walletStorage'

 
const baseState = {
  email: null,            
  phone: null,        
  balances: {           
    USD: 0,              
    EUR: 0,           
    NGN: 0              
  },
  transactions: [],      
  isLoading: false,       
  error: null            
}

const persisted = loadWalletState()
const initialState = persisted ? { ...baseState, ...persisted } : baseState

const persist = (state) => persistWalletState(state)


const walletSlice = createSlice({
  name: 'wallet',  
  
  initialState,    
  reducers: {
  
    createWallet: (state, action) => {
      state.email = action.payload.email || null
      state.phone = action.payload.phone || null
      state.error = null  
      persist(state)
    },
    
   
    depositMoney: (state, action) => {
      const { currency, amount } = action.payload
      
      state.balances[currency] += amount
      
      state.transactions.unshift({
        id: Date.now(), 
        type: 'deposit',
        currency,
        amount,
        timestamp: new Date().toISOString(),
        status: 'completed'
      })
      
      state.error = null
      persist(state)
    },
    
   
    setLoading: (state, action) => {
      state.isLoading = action.payload 
    },
    
   
    setError: (state, action) => {
      state.error = action.payload   
      state.isLoading = false        
      persist(state)
    },
    
 
    clearError: (state) => {
      state.error = null
    },
    
   
    addTransaction: (state, action) => {
      state.transactions.unshift({
        id: Date.now(),
        ...action.payload,
        timestamp: new Date().toISOString()
      })
      persist(state)
    },
    
   
    swapCurrency: (state, action) => {
      const { fromCurrency, fromAmount, toCurrency, toAmount } = action.payload
      
      state.balances[fromCurrency] -= fromAmount
      
      state.balances[toCurrency] += toAmount
      
      state.transactions.unshift({
        id: Date.now(),
        type: 'swap',
        fromCurrency,
        fromAmount,
        toCurrency,
        toAmount,
        timestamp: new Date().toISOString(),
        status: 'completed'
      })
      
      state.error = null
      persist(state)
    },
    
   
    sendMoney: (state, action) => {
      const { currency, amount, recipient } = action.payload
      state.balances[currency] -= amount
      
      state.transactions.unshift({
        id: Date.now(),
        type: 'send',
        currency,
        amount,
        recipient,
        timestamp: new Date().toISOString(),
        status: 'completed'
      })
      
      state.error = null
      persist(state)
    }
  }
})

 
export const { 
  createWallet, 
  depositMoney, 
  setLoading, 
  setError, 
  clearError,
  addTransaction,
  swapCurrency,
  sendMoney
} = walletSlice.actions

export default walletSlice.reducer
