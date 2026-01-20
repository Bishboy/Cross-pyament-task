// This component shows how to UPDATE data in Redux
// It creates a wallet by dispatching an action

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createWallet, setLoading, setError, clearError } from '../store/slices/walletSlice'

function CreateWalletForm() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  
 
  const dispatch = useDispatch()
  
  const existingEmail = useSelector(state => state.wallet.email)
  const existingPhone = useSelector(state => state.wallet.phone)
  
 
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
    <div className=" bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 md:mb-6">
      <h2 className="text-lg md:text-xl font-bold mb-4">Create Wallet</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email (optional)
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="your@email.com"
          />
        </div>
        
        <div className="text-center text-gray-500">OR</div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number (optional)
          </label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="+1234567890"
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Create Wallet
        </button>
      </form>
    </div>
  )
}

export default CreateWalletForm
