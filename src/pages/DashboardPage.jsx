// Dashboard Page - Main overview page
// Shows wallet summary, balances, and chart

import React from 'react'
import WalletDisplay from '../components/WalletDisplay'
import BalanceChart from '../components/BalanceChart'
import CreateWalletForm from '../components/CreateWalletForm'

function DashboardPage() {
  return (
    <div className="space-y-4 md:space-y-6 ">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Dashboard</h1>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">Overview of your wallet and balances</p>
      </div>
      <CreateWalletForm />
      <WalletDisplay />
      <BalanceChart />
    </div>
  )
}

export default DashboardPage
