// Deposit Page - Dedicated page for depositing funds

import React from 'react'
import DepositFunds from '../components/DepositFunds'
import WalletDisplay from '../components/WalletDisplay'

function DepositPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Deposit Funds</h1>
        <p className="text-gray-600 mt-1">Add money to your wallet</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
