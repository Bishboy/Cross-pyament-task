// This component allows users to send money to another wallet
// Uses mock API to simulate sending money

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { sendMoney as sendMoneyAction, setError, clearError } from '../store/slices/walletSlice'
import { sendMoney } from '../services/walletApi'
import FormInput from './FormInput'
import FormSelect from './FormSelect'
import FormButton from './FormButton'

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
    <div className="panel p-4 md:p-6 mb-4 md:mb-6">
      <h2 className="panel-heading">Send Money</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          id="recipient"
          label="Recipient (Email or Phone)"
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="user@example.com or +1234567890"
          disabled={isLoading}
          required
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FormSelect
              id="currency"
              label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              disabled={isLoading}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="NGN">NGN (₦)</option>
            </FormSelect>
            <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
              Balance: {getCurrencySymbol(currency)}{balances[currency].toFixed(2)}
            </p>
          </div>
          
          <FormInput
            id="amount"
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0.01"
            placeholder="0.00"
            disabled={isLoading}
            required
          />
        </div>
        
        <FormButton
          variant="purple"
          isLoading={isLoading}
        >
          Send Money
        </FormButton>
      </form>
    </div>
  )
}

export default SendMoney
