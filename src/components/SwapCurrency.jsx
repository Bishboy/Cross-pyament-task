// This component allows users to swap/convert currency
// It uses a live FX API to get real exchange rates
// Shows error handling if API fails

import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { swapCurrency, setError, clearError } from '../store/slices/walletSlice'
import { getExchangeRate } from '../services/fxApi'

function SwapCurrency() {
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [amount, setAmount] = useState('')
  const [exchangeRate, setExchangeRate] = useState(null)
  const [convertedAmount, setConvertedAmount] = useState(null)
  const [isLoading, setIsLoading] = useState(false)  
  
  const dispatch = useDispatch()
  const balances = useSelector(state => state.wallet.balances)
  const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
  
  const fetchExchangeRate = useCallback(async () => {
    try {
      const rate = await getExchangeRate(fromCurrency, toCurrency)
      setExchangeRate(rate)
    } catch (error) {
      setExchangeRate(null)
    }
  }, [fromCurrency, toCurrency])

  useEffect(() => {
    if (!hasWallet) return
    
    if (fromCurrency !== toCurrency) {
      fetchExchangeRate()
    } else {
      setExchangeRate(1)
      setConvertedAmount(null)
    }
  }, [fromCurrency, toCurrency, hasWallet, fetchExchangeRate])

  useEffect(() => {
    if (!hasWallet) return
    
    if (amount && fromCurrency !== toCurrency && exchangeRate) {
      const amountNum = parseFloat(amount)
      if (amountNum > 0 && exchangeRate) {
        const converted = amountNum * exchangeRate
        setConvertedAmount(converted)
      }
    } else {
      setConvertedAmount(null)
    }
  }, [amount, exchangeRate, fromCurrency, toCurrency, hasWallet])

  if (!hasWallet) {
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const swapAmount = parseFloat(amount)
    if (!amount || swapAmount <= 0) {
      dispatch(setError('Please enter a valid amount greater than 0'))
      return
    }
    
    if (balances[fromCurrency] < swapAmount) {
      dispatch(setError(`Insufficient balance. You have ${balances[fromCurrency].toFixed(2)} ${fromCurrency}`))
      return
    }
    
    if (fromCurrency === toCurrency) {
      dispatch(setError('Please select different currencies'))
      return
    }
    
    dispatch(clearError())
    setIsLoading(true)
    
    try {
      const rate = await getExchangeRate(fromCurrency, toCurrency)
      const converted = swapAmount * rate
      dispatch(swapCurrency({
        fromCurrency,
        fromAmount: swapAmount,
        toCurrency,
        toAmount: converted
      }))
      
      const currencySymbols = { USD: '$', EUR: '€', NGN: '₦' }
      const fromSymbol = currencySymbols[fromCurrency] || fromCurrency
      const toSymbol = currencySymbols[toCurrency] || toCurrency
      toast.success(`Successfully swapped ${fromSymbol}${swapAmount.toFixed(2)} ${fromCurrency} to ${toSymbol}${converted.toFixed(2)} ${toCurrency}!`)
      
      setAmount('')
      setConvertedAmount(null)
      
    } catch (error) {
      dispatch(setError(error.message || 'Failed to swap currency. Please check your internet connection and try again.'))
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
      <h2 className="text-lg md:text-xl font-bold mb-4">Swap Currency</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="fromCurrency" className="block text-sm font-medium text-gray-700 mb-1">
              From
            </label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="NGN">NGN (₦)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Balance: {getCurrencySymbol(fromCurrency)}{balances[fromCurrency].toFixed(2)}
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
          
          <div>
            <label htmlFor="toCurrency" className="block text-sm font-medium text-gray-700 mb-1">
              To
            </label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="NGN">NGN (₦)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Balance: {getCurrencySymbol(toCurrency)}{balances[toCurrency].toFixed(2)}
            </p>
          </div>
        </div>
        
        {exchangeRate && fromCurrency !== toCurrency && (
          <div className="bg-blue-50 p-3 rounded-md">
            <p className="text-sm text-gray-700">
              <strong>Exchange Rate:</strong> 1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
            </p>
            {convertedAmount !== null && (
              <p className="text-sm text-gray-700 mt-1">
                <strong>You will receive:</strong> {getCurrencySymbol(toCurrency)}{convertedAmount.toFixed(2)}
              </p>
            )}
          </div>
        )}
        
        {!exchangeRate && fromCurrency !== toCurrency && (
          <div className="bg-yellow-50 p-3 rounded-md">
            <p className="text-sm text-yellow-700">
              Loading exchange rate...
            </p>
          </div>
        )}
        
        <button
          type="submit"
          disabled={isLoading || !exchangeRate || fromCurrency === toCurrency}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Swapping...' : 'Swap Currency'}
        </button>
      </form>
    </div>
  )
}

export default SwapCurrency
