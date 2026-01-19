// This is our main App component
// Sets up React Router for navigation between different pages

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import DashboardLayout from './components/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import DepositPage from './pages/DepositPage'
import SwapPage from './pages/SwapPage'
import SendPage from './pages/SendPage'
import TransactionsPage from './pages/TransactionsPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<DashboardLayout />}>
                    <Route index element={<DashboardPage />} />

                    <Route path="deposit" element={<DepositPage />} />

                    <Route path="swap" element={<SwapPage />} />

                    <Route path="send" element={<SendPage />} />

                    <Route path="transactions" element={<TransactionsPage />} />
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
                theme="light"
            />
        </BrowserRouter>
    )
}

export default App
