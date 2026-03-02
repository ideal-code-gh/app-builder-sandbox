import ky from 'ky'
import { createContext, useContext } from 'react'

const AppContext = createContext({})

export const AppProvider = ({ children, config }) => {
  const configKy = ky.create({
    prefixUrl: `https://${config.runtimeNamespace}.adobeioruntime.net/api/v1/web/`,
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${config.imsToken}`,
      'x-gw-ims-org-id': config.imsOrgId,
    }
  })

  return (
    <AppContext.Provider value={{configKy}}>
      {children}
    </AppContext.Provider>
  )
}

export default function Context() {
  return useContext(AppContext)
}
