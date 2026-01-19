// This file handles currency exchange rate API calls
// We'll use a free FX API: exchangerate-api.com

/**
 * Get live exchange rate between two currencies
 * Uses exchangerate-api.com (free, no API key needed for basic usage)
 * 
 * @param {string} fromCurrency - Currency to convert from (e.g., 'USD')
 * @param {string} toCurrency - Currency to convert to (e.g., 'EUR')
 * @returns {Promise<number>} - Exchange rate
 */
export const getExchangeRate = async (fromCurrency, toCurrency) => {
  if (fromCurrency === toCurrency) {
    return 1
  }

  try {
    
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
    )
    
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates')
    }
    
    const data = await response.json()
    
    const rate = data.rates[toCurrency]
    
    if (!rate) {
      throw new Error(`Exchange rate not available for ${toCurrency}`)
    }
    
    return rate
  } catch (error) {
   
    throw new Error(`Failed to get exchange rate: ${error.message}`)
  }
}

/**
 * Convert amount from one currency to another
 * 
 * @param {number} amount - Amount to convert
 * @param {string} fromCurrency - Source currency
 * @param {string} toCurrency - Target currency
 * @returns {Promise<number>} - Converted amount
 */
export const convertCurrency = async (amount, fromCurrency, toCurrency) => {
  const rate = await getExchangeRate(fromCurrency, toCurrency)
  return amount * rate
}
