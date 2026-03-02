import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import {
  Provider,
  ToastContainer,
} from '@react-spectrum/s2'

import { AppProvider } from './Context'
import Nav from './Nav'
import Routes from './Routes'

export default (config) => {
  // eslint-disable-next-line no-undef
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider>
        <AppProvider config={config}>
          <BrowserRouter>
            <ToastContainer placement="top" />
            <Nav />
            <Routes />
          </BrowserRouter>
        </AppProvider>
      </Provider>
    </StrictMode>
  )
}
