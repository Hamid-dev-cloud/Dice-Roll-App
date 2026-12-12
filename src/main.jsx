import '@mantine/core/styles.css'
import  React  from 'react'
import { MantineProvider } from '@mantine/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <MantineProvider>
    <App />
  </MantineProvider>
  </React.StrictMode>
)
