// This is our main App component
// Sets up React Router for navigation between different pages
// Uses React.lazy() for code-splitting to reduce initial bundle size

import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import DashboardLayout from './components/DashboardLayout'
import { useTheme } from './context/ThemeContext'

// Lazy load page components for code-splitting
// These will be loaded only when the route is accessed
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const DepositPage = lazy(() => import('./pages/DepositPage'))
const SwapPage = lazy(() => import('./pages/SwapPage'))
const SendPage = lazy(() => import('./pages/SendPage'))
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'))

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
)

function App() {
    const { theme } = useTheme()

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<DashboardLayout />}>
                    <Route 
                        index 
                        element={
                            <Suspense fallback={<PageLoader />}>
                                <DashboardPage />
                            </Suspense>
                        } 
                    />

                    <Route 
                        path="deposit" 
                        element={
                            <Suspense fallback={<PageLoader />}>
                                <DepositPage />
                            </Suspense>
                        } 
                    />

                    <Route 
                        path="swap" 
                        element={
                            <Suspense fallback={<PageLoader />}>
                                <SwapPage />
                            </Suspense>
                        } 
                    />

                    <Route 
                        path="send" 
                        element={
                            <Suspense fallback={<PageLoader />}>
                                <SendPage />
                            </Suspense>
                        } 
                    />

                    <Route 
                        path="transactions" 
                        element={
                            <Suspense fallback={<PageLoader />}>
                                <TransactionsPage />
                            </Suspense>
                        } 
                    />
                </Route>
            </Routes>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={theme === 'dark' ? 'dark' : 'light'}
            />
        </BrowserRouter>
    )
}

export default App
