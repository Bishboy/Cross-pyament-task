// Reusable Form Button Component

import React from 'react'

function FormButton({
  type = 'submit',
  children,
  disabled = false,
  isLoading = false,
  variant = 'primary', // primary, success, danger, secondary, purple
  className = '',
  ...props
}) {
  const baseClasses = 'w-full py-2 px-4 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 disabled:bg-gray-400 disabled:cursor-not-allowed'
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    purple: 'bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500'
  }

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {isLoading ? 'Processing...' : children}
    </button>
  )
}

export default FormButton
