// Swap Page - Dedicated page for currency swapping

import React from 'react'
import SwapCurrency from '../components/SwapCurrency'
import WalletDisplay from '../components/WalletDisplay'

function SwapPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Swap Currency</h1>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">Convert between USD, EUR, and NGN using live exchange rates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-1">
          <WalletDisplay />
        </div>

        <div className="lg:col-span-2">
          <SwapCurrency />
        </div>
      </div>
    </div>
  )
}

export default SwapPage
