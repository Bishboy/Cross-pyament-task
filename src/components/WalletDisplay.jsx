// This component shows how to READ data from Redux
// It displays the current wallet balances

import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearError } from '../store/slices/walletSlice'

function WalletDisplay() {
  const dispatch = useDispatch()
  const balances = useSelector(state => state.wallet.balances)
  const email = useSelector(state => state.wallet.email)
  const phone = useSelector(state => state.wallet.phone)
  const isLoading = useSelector(state => state.wallet.isLoading)
  const error = useSelector(state => state.wallet.error)

  // Auto-dismiss error after 7 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError())
      }, 7000)
      return () => clearTimeout(timer)
    }
  }, [error, dispatch])

  if (!email && !phone) {
    return (
      <div className="panel p-4 md:p-6">
        <h2 className="panel-heading">Wallet</h2>
        <p className="muted">No wallet created yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="panel p-4 md:p-6">
      <h2 className="panel-heading">My Wallet</h2>
      
      {isLoading && (
        <div className="text-blue-400 mb-4">Loading...</div>
      )}
      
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
      
      <div className="mb-4">
        {email && <p className="text-gray-700 dark:text-gray-100"><strong>Email:</strong> {email}</p>}
        {phone && <p className="text-gray-700 dark:text-gray-100"><strong>Phone:</strong> {phone}</p>}
      </div>
      
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">Balances:</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/40 p-3 rounded">
            <div className="text-sm text-gray-600 dark:text-gray-200">USD</div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">${balances.USD.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/40 p-3 rounded">
            <div className="text-sm text-gray-600 dark:text-gray-200">EUR</div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">€{balances.EUR.toFixed(2)}</div>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/40 p-3 rounded">
            <div className="text-sm text-gray-600 dark:text-gray-200">NGN</div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">₦{balances.NGN.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletDisplay
