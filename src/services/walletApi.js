// This file contains mock API functions
// Mock = fake, but acts like a real API
// We use setTimeout to simulate network delay

/**
 * Mock API: Deposit money into wallet
 * In a real app, this would call: POST /api/wallet/deposit
 * 
 * @param {string} currency - Currency code (USD, EUR, NGN)
 * @param {number} amount - Amount to deposit
 * @returns {Promise} - Resolves with success message
 */
export const depositFunds = async (currency, amount) => {
  await new Promise(resolve => setTimeout(resolve, 1500))
  
 
  if (Math.random() > 0.9) {
    throw new Error('Deposit failed. Please try again.')
  }
  
  
  return {
    success: true,
    message: `Successfully deposited ${amount} ${currency}`,
    currency,
    amount
  }
}

 
export const createWalletApi = async (email, phone) => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  if (Math.random() > 0.95) {
    throw new Error('Failed to create wallet. Please try again.')
  }
  
  return {
    success: true,
    message: 'Wallet created successfully',
    email,
    phone
  }
}

/**
 * Mock API: Send money to another wallet
 * In a real app, this would call: POST /api/wallet/send
 * 
 * @param {string} recipient - Recipient's email or phone
 * @param {string} currency - Currency code
 * @param {number} amount - Amount to send
 * @returns {Promise} - Resolves with success message
 */
export const sendMoney = async (recipient, currency, amount) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
 
  if (!recipient || recipient.trim().length === 0) {
    throw new Error('Please enter a valid recipient')
  }
  
  
  if (Math.random() > 0.85) {
    throw new Error('Failed to send money. Recipient may not exist. Please try again.')
  }
  
  return {
    success: true,
    message: `Successfully sent ${amount} ${currency} to ${recipient}`,
    recipient,
    currency,
    amount
  }
}
