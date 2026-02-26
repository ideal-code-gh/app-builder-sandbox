import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from '@react-spectrum/s2'

import Nav from './Nav'
import Routes from './Routes'

export default () => {
  // eslint-disable-next-line no-undef
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider>
        <BrowserRouter>
          <Nav />
          <Routes />
        </BrowserRouter>
      </Provider>
    </StrictMode>
  )
}
