// This component displays the transaction history
// It reads transactions from Redux and displays them in a list

import React from 'react'
import { useSelector } from 'react-redux'

function TransactionHistory() {
  const transactions = useSelector(state => state.wallet.transactions)
  const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
  if (!hasWallet) {
    return null
  }

  const getCurrencySymbol = (currency) => {
    const symbols = {
      USD: '$',
      EUR: '€',
      NGN: '₦'
    }
    return symbols[currency] || currency
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getTypeColor = (type) => {
    const colors = {
      deposit: 'bg-green-100 text-green-800',
      swap: 'bg-blue-100 text-blue-800',
      send: 'bg-purple-100 text-purple-800',
      receive: 'bg-yellow-100 text-yellow-800'
    }
    return colors[type] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="panel p-4 md:p-6">
      <h2 className="panel-heading">Transaction History</h2>
      
      {transactions.length === 0 ? (
        <p className="muted text-center py-8">No transactions yet. Make a deposit to get started!</p>
      ) : (
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800/60"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getTypeColor(transaction.type)} dark:bg-opacity-60`}>
                      {transaction.type.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-300">
                      {formatDate(transaction.timestamp)}
                    </span>
                  </div>
                  
                  {transaction.type === 'deposit' && (
                    <p className="text-gray-700 dark:text-gray-100">
                      Deposited {getCurrencySymbol(transaction.currency)}{transaction.amount.toFixed(2)}
                    </p>
                  )}
                  
                  {transaction.type === 'swap' && (
                    <p className="text-gray-700 dark:text-gray-100">
                      Swapped {getCurrencySymbol(transaction.fromCurrency)}{transaction.fromAmount?.toFixed(2)} 
                      → {getCurrencySymbol(transaction.toCurrency)}{transaction.toAmount?.toFixed(2)}
                    </p>
                  )}
                  
                  {transaction.type === 'send' && (
                    <p className="text-gray-700 dark:text-gray-100">
                      Sent {getCurrencySymbol(transaction.currency)}{transaction.amount.toFixed(2)} 
                      to {transaction.recipient}
                    </p>
                  )}
                  
                  {transaction.type === 'receive' && (
                    <p className="text-gray-700 dark:text-gray-100">
                      Received {getCurrencySymbol(transaction.currency)}{transaction.amount.toFixed(2)} 
                      from {transaction.sender}
                    </p>
                  )}
                </div>
                
                <span className={`text-sm font-semibold ${
                  transaction.type === 'deposit' || transaction.type === 'receive' 
                    ? 'text-green-600' 
                    : 'text-gray-600'
                }`}>
                  {transaction.status === 'completed' ? '✓ Completed' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TransactionHistory
