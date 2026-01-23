// This component shows how to UPDATE data in Redux
// It creates a wallet by dispatching an action

import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createWallet, setLoading, setError, clearError } from '../store/slices/walletSlice'
import FormInput from './FormInput'
import FormButton from './FormButton'

function CreateWalletForm() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const dispatch = useDispatch()
  
  const existingEmail = useSelector(state => state.wallet.email)
  const existingPhone = useSelector(state => state.wallet.phone)
  const error = useSelector(state => state.wallet.error)
  const isLoading = useSelector(state => state.wallet.isLoading)

  // Auto-dismiss error after 7 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError())
      }, 7000)
      return () => clearTimeout(timer)
    }
  }, [error, dispatch])
  
  if (existingEmail || existingPhone) {
    return null   
  }

 
  const handleSubmit = async (e) => {
    e.preventDefault()  
    
    if (!email && !phone) {
      dispatch(setError('Please enter either email or phone number'))
      return
    }
    
    dispatch(clearError())
    
    dispatch(setLoading(true))
    
    setTimeout(() => {
      dispatch(createWallet({ email: email || null, phone: phone || null }))
      
      dispatch(setLoading(false))
      setEmail('')
      setPhone('')
    }, 1000)  
  }

  return (
    <div className="panel p-4 md:p-6 mb-4 md:mb-6">
      <h2 className="panel-heading">Create Wallet</h2>
      
      {error && (
        <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-4 flex items-center justify-between gap-3">
          <span>Error: {error}</span>
          <button
            onClick={() => dispatch(clearError())}
            className="flex-shrink-0 text-red-700 dark:text-red-200 hover:text-red-900 dark:hover:text-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
            aria-label="Close error message"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      
      {isLoading && (
        <div className="text-blue-600 dark:text-blue-400 mb-4">Creating wallet...</div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          id="email"
          label="Email (optional)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
        />
        
        <div className="text-center text-gray-500 dark:text-gray-300">OR</div>
        
        <FormInput
          id="phone"
          label="Phone Number (optional)"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1234567890"
        />
        
        <FormButton variant="primary">
          Create Wallet
        </FormButton>
      </form>
    </div>
  )
}

export default CreateWalletForm
