// This component allows users to deposit money into their wallet
// It shows how to:
// 1. Call a mock API
// 2. Handle loading states
// 3. Handle errors
// 4. Update Redux store on success

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { depositMoney, setLoading, setError, clearError } from '../store/slices/walletSlice'
import { depositFunds } from '../services/walletApi'

function DepositFunds() {
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [isLoading, setIsLoading] = useState(false)  
  
  const dispatch = useDispatch()
  const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
  
  if (!hasWallet) {
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const depositAmount = parseFloat(amount)
    if (!amount || depositAmount <= 0) {
      dispatch(setError('Please enter a valid amount greater than 0'))
      return
    }
    
    dispatch(clearError())
    setIsLoading(true)
    
    try {
      await depositFunds(currency, depositAmount)
      
      dispatch(depositMoney({ currency, amount: depositAmount }))
      const currencySymbols = { USD: '$', EUR: '€', NGN: '₦' }
      const symbol = currencySymbols[currency] || currency
      toast.success(`Successfully deposited ${symbol}${depositAmount.toFixed(2)} ${currency}!`)
      setAmount('')
      
    } catch (error) {
      dispatch(setError(error.message || 'Deposit failed. Please try again.'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 md:mb-6">
      <h2 className="text-lg md:text-xl font-bold mb-4">Deposit Funds</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">
              Currency
            </label>
            <select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="NGN">NGN (₦)</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
              disabled={isLoading}
            />
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Deposit'}
        </button>
      </form>
    </div>
  )
}

export default DepositFunds
