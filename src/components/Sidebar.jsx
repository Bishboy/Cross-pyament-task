// Sidebar Navigation Component
// Extracted from DashboardLayout for better code organization
// Includes mobile responsive hamburger menu

import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTheme } from '../context/ThemeContext'

function Sidebar({ isMobileMenuOpen, closeMobileMenu, toggleMobileMenu }) {
    const hasWallet = useSelector(state => state.wallet.email || state.wallet.phone)
    const { theme, toggleTheme } = useTheme()

    return (
        <>
            {/* Mobile Header with Hamburger Menu */}
            <div className="md:hidden bg-blue-900 dark:bg-blue-950 text-white p-4 flex  items-center justify-between gap-2">
                <div>
                    <h1 className="text-lg font-bold">Payment Dashboard</h1>
                    <p className="text-xs text-blue-300">Cross-Border Payments</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="p-2 rounded-md bg-blue-800 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        <span className="sr-only">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                        {theme === 'dark' ? (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path
                                    d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path d="M12 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M12 20v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M4.93 4.93 6.34 6.34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M17.66 17.66l1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M2 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M4.93 19.07l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path
                                    d="M21 13.2A7.5 7.5 0 0 1 10.8 3a6 6 0 1 0 10.2 10.2Z"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </button>
                    <button
                        onClick={toggleMobileMenu}
                        className="p-2 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Sidebar - Hidden on mobile, shown on desktop */}
            <aside
                className={`
          fixed md:fixed inset-y-0 left-0 z-50
          w-64 bg-blue-900 dark:bg-blue-950 text-white flex flex-col h-screen
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
            >
                {/* Desktop Header */}
                <div className="hidden md:block p-6 border-b border-blue-800/70">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h1 className="text-xl font-bold">Payment Dashboard</h1>
                            <p className="text-sm text-blue-200 mt-1">Cross-Border Payments</p>
                        </div>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="p-2 rounded-md bg-blue-800 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="sr-only">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                            {theme === 'dark' ? (
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path d="M12 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M12 20v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M4.93 4.93 6.34 6.34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M17.66 17.66l1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M2 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M4.93 19.07l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M21 13.2A7.5 7.5 0 0 1 10.8 3a6 6 0 1 0 10.2 10.2Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Close Button */}
                <div className="md:hidden p-4 border-b border-blue-800 flex items-center justify-between gap-2">
                    <div>
                        <h1 className="text-lg font-bold">Payment Dashboard</h1>
                        <p className="text-xs text-blue-300">Cross-Border Payments</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="p-2 rounded-md bg-blue-800 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="sr-only">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                            {theme === 'dark' ? (
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path d="M12 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M12 20v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M4.93 4.93 6.34 6.34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M17.66 17.66l1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M2 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M4.93 19.07l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M21 13.2A7.5 7.5 0 0 1 10.8 3a6 6 0 1 0 10.2 10.2Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>
                        <button
                            onClick={closeMobileMenu}
                            className="p-2 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label="Close menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <NavLink
                        to="/"
                        end
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                ? 'bg-blue-800 text-white'
                                : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                            }`
                        }
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>Dashboard</span>
                    </NavLink>

                    {hasWallet && (
                        <>
                            <NavLink
                                to="/deposit"
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-blue-800 text-white'
                                        : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                                    }`
                                }
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                <span>Deposit</span>
                            </NavLink>

                            <NavLink
                                to="/swap"
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-blue-800 text-white'
                                        : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                                    }`
                                }
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                </svg>
                                <span>Swap Currency</span>
                            </NavLink>

                            <NavLink
                                to="/send"
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-blue-800 text-white'
                                        : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                                    }`
                                }
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                <span>Send Money</span>
                            </NavLink>

                            <NavLink
                                to="/transactions"
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-blue-800 text-white'
                                        : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                                    }`
                                }
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                <span>Transactions</span>
                            </NavLink>
                        </>
                    )}
                </nav>

                <div className="hidden md:block p-4 border-t border-blue-800">
                    <p className="text-xs text-blue-300 text-center">
                        Cross-Border Payment Dashboard
                    </p>
                </div>
            </aside>
        </>
    )
}

export default Sidebar
