// This component allows users to send money to another wallet
// Uses mock API to simulate sending money

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { sendMoney as sendMoneyAction, setError, clearError } from '../store/slices/walletSlice'
import { sendMoney } from '../services/walletApi'

function SendMoney() {
  // Local state for form inputs
  const [recipient, setRecipient] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [amount, setAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)  
  const dispatch = useDispatch()
  const balances = useSelector(state => state.wallet.balances)
  const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
  
  if (!hasWallet) {
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!recipient.trim()) {
      dispatch(setError('Please enter recipient email or phone number'))
      return
    }
    
    const sendAmount = parseFloat(amount)
    if (!amount || sendAmount <= 0) {
      dispatch(setError('Please enter a valid amount greater than 0'))
      return
    }
    
    if (balances[currency] < sendAmount) {
      dispatch(setError(`Insufficient balance. You have ${getCurrencySymbol(currency)}${balances[currency].toFixed(2)}`))
      return
    }
    
    dispatch(clearError())
    
    setIsLoading(true)
    
    try {
      await sendMoney(recipient.trim(), currency, sendAmount)
      dispatch(sendMoneyAction({
        currency,
        amount: sendAmount,
        recipient: recipient.trim()
      }))
      
      const symbol = getCurrencySymbol(currency)
      toast.success(`Successfully sent ${symbol}${sendAmount.toFixed(2)} ${currency} to ${recipient.trim()}!`)
      setRecipient('')
      setAmount('')
      
    } catch (error) {
      dispatch(setError(error.message || 'Failed to send money. Please try again.'))
    } finally {
      setIsLoading(false)
    }
  }

  const getCurrencySymbol = (currency) => {
    const symbols = { USD: '$', EUR: '€', NGN: '₦' }
    return symbols[currency] || currency
  }

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 md:mb-6">
      <h2 className="text-lg md:text-xl font-bold mb-4">Send Money</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-1">
            Recipient (Email or Phone)
          </label>
          <input
            type="text"
            id="recipient"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="user@example.com or +1234567890"
            disabled={isLoading}
          />
        </div>
        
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
              disabled={isLoading}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="NGN">NGN (₦)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Balance: {getCurrencySymbol(currency)}{balances[currency].toFixed(2)}
            </p>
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
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Send Money'}
        </button>
      </form>
    </div>
  )
}

export default SendMoney
