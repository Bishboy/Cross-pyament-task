// Reusable Form Select Component

import React from 'react'

function FormSelect({
    id,
    label,
    value,
    onChange,
    options = [],
    disabled = false,
    required = false,
    className = '',
    children,
    ...props
}) {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <select
                id={id}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                className={`select ${className}`}
                {...props}
            >
                {children || options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default FormSelect
