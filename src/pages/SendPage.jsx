// Send Page - Dedicated page for sending money

import React from 'react'
import SendMoney from '../components/SendMoney'
import WalletDisplay from '../components/WalletDisplay'

function SendPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Send Money</h1>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">Transfer funds to another wallet</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-1">
          <WalletDisplay />
        </div>

        <div className="lg:col-span-2">
          <SendMoney />
        </div>
      </div>
    </div>
  )
}

export default SendPage
