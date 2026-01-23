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
import FormInput from './FormInput'
import FormSelect from './FormSelect'
import FormButton from './FormButton'

function DepositFunds() {
  // const [amount, setAmount] = useState('')
  // const [currency, setCurrency] = useState('USD')
  // const [isLoading, setIsLoading] = useState(false) 
  
  const [amount, setAmount] = useState("")
  const [currency, setCurrency] = useState("USD")
  const [isLoading, setIsLoading] = useState(false)
  
  const dispatch = useDispatch();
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
    <div className="panel p-4 md:p-6 mb-4 md:mb-6 ">
      <h2 className="panel-heading">Deposit Funds</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          variant="success"
          isLoading={isLoading}
        >
          Deposit
        </FormButton>
      </form>
    </div>
  )
}

export default DepositFunds
