import {
  Route,
  Routes as ReactRoutes,
} from 'react-router-dom'

import Config from './pages/Config'
import Main from './pages/Main'

export default function Routes() {
  return (
    <ReactRoutes>
      <Route path="/" element={<Main />} />
      <Route path="/config" element={<Config />} />
      <Route path="*" element={<Main />} />
    </ReactRoutes>
  )
}
