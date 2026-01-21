// This is the entry point of our React app
// Think of it as the "starting line" - React starts here and renders our App component

import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import App from './App'
import './index.css'
import { ThemeProvider } from './context/ThemeContext'

const Root = () => {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js').catch(() => {
        // non-blocking
      })
    }
  }, [])

  return (
    <React.StrictMode>
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>
    </React.StrictMode>
  )
}

// This finds the <div id="root"> in index.html and renders our App inside it
ReactDOM.createRoot(document.getElementById('root')).render(<Root />)
