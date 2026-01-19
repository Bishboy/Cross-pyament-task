// This file sets up our Redux store
// Think of the store as a "big box" that holds all our app's data

import { configureStore } from '@reduxjs/toolkit'
import walletReducer from './slices/walletSlice'

export const store = configureStore({
  reducer: {
  
    wallet: walletReducer,
    
 
  },
})
