// Transactions Page - Dedicated page for viewing transaction history

import React from 'react'
import TransactionHistory from '../components/TransactionHistory'
import WalletDisplay from '../components/WalletDisplay'

function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Transaction History</h1>
        <p className="text-gray-600 mt-1">View all your deposits, swaps, and transfers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Summary (on the side) */}
        <div className="lg:col-span-1">
          <WalletDisplay />
        </div>

        {/* Transaction History (main content) */}
        <div className="lg:col-span-2">
          <TransactionHistory />
        </div>
      </div>
    </div>
  )
}

export default TransactionsPage
