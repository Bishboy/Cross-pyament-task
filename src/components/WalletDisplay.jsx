// This component shows how to READ data from Redux
// It displays the current wallet balances

import React from 'react'
import { useSelector } from 'react-redux'

function WalletDisplay() {
 
  const balances = useSelector(state => state.wallet.balances)
  const email = useSelector(state => state.wallet.email)
  const phone = useSelector(state => state.wallet.phone)
  const isLoading = useSelector(state => state.wallet.isLoading)
  const error = useSelector(state => state.wallet.error)

  if (!email && !phone) {
    return (
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
        <h2 className="text-lg md:text-xl font-bold mb-4">Wallet</h2>
        <p className="text-gray-600">No wallet created yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
      <h2 className="text-lg md:text-xl font-bold mb-4">My Wallet</h2>
      
      {isLoading && (
        <div className="text-blue-600 mb-4">Loading...</div>
      )}
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}
      
      <div className="mb-4">
        {email && <p className="text-gray-700"><strong>Email:</strong> {email}</p>}
        {phone && <p className="text-gray-700"><strong>Phone:</strong> {phone}</p>}
      </div>
      
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800">Balances:</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-3 rounded">
            <div className="text-sm text-gray-600">USD</div>
            <div className="text-lg font-bold">${balances.USD.toFixed(2)}</div>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <div className="text-sm text-gray-600">EUR</div>
            <div className="text-lg font-bold">€{balances.EUR.toFixed(2)}</div>
          </div>
          <div className="bg-yellow-50 p-3 rounded">
            <div className="text-sm text-gray-600">NGN</div>
            <div className="text-lg font-bold">₦{balances.NGN.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletDisplay
