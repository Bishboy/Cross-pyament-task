// Deposit Page - Dedicated page for depositing funds

import React from 'react'
import DepositFunds from '../components/DepositFunds'
import WalletDisplay from '../components/WalletDisplay'

function DepositPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Deposit Funds</h1>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">Add money to your wallet</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-1">
          <WalletDisplay />
        </div>

        <div className="lg:col-span-2">
          <DepositFunds />
        </div>
      </div>
    </div>
  )
}

export default DepositPage
