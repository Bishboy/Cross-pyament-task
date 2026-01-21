// This component displays wallet balances in a chart
// Uses Recharts library - a simple React charting library
// Shows balances for USD, EUR, and NGN

import React from 'react'
import { useSelector } from 'react-redux'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

function BalanceChart() {
 
  const balances = useSelector(state => state.wallet.balances)
  const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
  
  // Don't show if wallet doesn't exist
  if (!hasWallet) {
    return null
  }

 
  const chartData = [
    {
      currency: 'USD',
      balance: balances.USD,
      symbol: '$'
    },
    {
      currency: 'EUR',
      balance: balances.EUR,
      symbol: '€'
    },
    {
      currency: 'NGN',
      balance: balances.NGN,
      symbol: '₦'
    }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white dark:bg-gray-900 p-3 border border-gray-300 dark:border-gray-700 rounded shadow-lg">
          <p className="font-semibold">{data.currency}</p>
          <p className="text-blue-600">
            {data.symbol}{data.balance.toFixed(2)}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="panel p-4 md:p-6 mb-4 md:mb-6">
      <h2 className="panel-heading">Balance Overview</h2>
      
 
      <ResponsiveContainer width="100%" height={250} className="min-h-[250px]">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          {/* CartesianGrid shows the grid lines */}
          <CartesianGrid strokeDasharray="3 3" />
          
          {/* XAxis shows the currency names (USD, EUR, NGN) */}
          <XAxis 
            dataKey="currency" 
            tick={{ fill: '#E5E7EB' }}
          />
          
          {/* YAxis shows the balance amounts */}
          <YAxis 
            tick={{ fill: '#E5E7EB' }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          
 
          <Tooltip content={<CustomTooltip />} />
          
       
          <Legend />
          
         
          <Bar 
            dataKey="balance" 
            fill="#3B82F6" 
            name="Balance"
            radius={[8, 8, 0, 0]} // Rounded top corners
          />
        </BarChart>
      </ResponsiveContainer>
      
     
      <p className="text-sm text-gray-500 dark:text-gray-300 mt-4 text-center">
        Hover over the bars to see exact amounts
      </p>
    </div>
  )
}

export default BalanceChart
