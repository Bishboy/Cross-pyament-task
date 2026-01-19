import React from 'react'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import WalletDisplay from '../WalletDisplay'
import walletReducer from '../../store/slices/walletSlice'

const createTestStore = (initialState) => {
    return configureStore({
        reducer: {
            wallet: walletReducer
        },
        preloadedState: {
            wallet: initialState
        }
    })
} 
describe('WalletDisplay', () => {
    test('should show message when wallet does not exist', () => {
        const store = createTestStore({
            email: null,
            phone: null,
            balances: { USD: 0, EUR: 0, NGN: 0 },
            transactions: [],
            isLoading: false,
            error: null
        })

        render(
            <Provider store={store}>
                <WalletDisplay />
            </Provider>
        )

        expect(screen.getByText(/No wallet created yet/i)).toBeInTheDocument()
        expect(screen.getByText(/Create one to get started/i)).toBeInTheDocument()
    })
 
    test('should display wallet with email', () => {
        const store = createTestStore({
            email: 'test@example.com',
            phone: null,
            balances: { USD: 100, EUR: 50, NGN: 200 },
            transactions: [],
            isLoading: false,
            error: null
        })

        render(
            <Provider store={store}>
                <WalletDisplay />
            </Provider>
        )

 
        expect(screen.getByText(/test@example.com/i)).toBeInTheDocument()
        expect(screen.getByText(/\$100.00/)).toBeInTheDocument()
        expect(screen.getByText(/€50.00/)).toBeInTheDocument()
        expect(screen.getByText(/₦200.00/)).toBeInTheDocument()
    })

    
    test('should display wallet with phone', () => {
        const store = createTestStore({
            email: null,
            phone: '+1234567890',
            balances: { USD: 0, EUR: 0, NGN: 0 },
            transactions: [],
            isLoading: false,
            error: null
        })

        render(
            <Provider store={store}>
                <WalletDisplay />
            </Provider>
        )
         expect(screen.getByText(/\+1234567890/)).toBeInTheDocument()
    })

  
    test('should display error message', () => {
        const store = createTestStore({
            email: 'test@example.com',
            phone: null,
            balances: { USD: 100, EUR: 0, NGN: 0 },
            transactions: [],
            isLoading: false,
            error: 'Something went wrong'
        })

        render(
            <Provider store={store}>
                <WalletDisplay />
            </Provider>
        )
 
        expect(screen.getByText(/Error: Something went wrong/)).toBeInTheDocument()
    })

 
    test('should display loading state', () => {
        const store = createTestStore({
            email: 'test@example.com',
            phone: null,
            balances: { USD: 100, EUR: 0, NGN: 0 },
            transactions: [],
            isLoading: true,
            error: null
        })

        render(
            <Provider store={store}>
                <WalletDisplay />
            </Provider>
        )

   
        expect(screen.getByText(/Loading.../)).toBeInTheDocument()
    })
})
