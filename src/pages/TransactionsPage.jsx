// Transactions Page - Dedicated page for viewing transaction history

import React from 'react'
import TransactionHistory from '../components/TransactionHistory'
import WalletDisplay from '../components/WalletDisplay'

function TransactionsPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Transaction History</h1>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">View all your deposits, swaps, and transfers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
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
