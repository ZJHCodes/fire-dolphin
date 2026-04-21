import { createContext, useContext } from 'react'
import { useTheme } from '../hooks/useTheme'
import { useTweaks } from '../hooks/useTweaks'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [theme, setTheme] = useTheme()
  const { tweaks, update, editMode } = useTweaks()

  return (
    <AppContext.Provider value={{ theme, setTheme, tweaks, update, editMode }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
