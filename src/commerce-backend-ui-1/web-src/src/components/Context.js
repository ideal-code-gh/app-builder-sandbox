import { createContext, useContext } from 'react'

const AppContext = createContext({})

export const AppProvider = ({ children, config }) => {
  return (
    <AppContext.Provider value={{config}}>
      {children}
    </AppContext.Provider>
  )
}

export default function Context() {
  return useContext(AppContext)
}
