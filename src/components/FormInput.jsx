// Reusable Form Input Component

import React from 'react'

function FormInput({
    id,
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    disabled = false,
    required = false,
    min,
    max,
    step,
    className = '',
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
            <input
                type={type}
                id={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                min={min}
                max={max}
                step={step}
                className={`input ${className}`}
                {...props}
            />
        </div>
    )
}

export default FormInput
