import { ReactNode, useEffect, useState } from 'react'
import { DefaultThemeType } from '@src/theme/types'
import { ThemeContext } from '@src/contexts/themeContext/ThemeContext'
import { storage } from '@src/utils/storage'
import { CURRENT_THEME } from '@src/utils/storage/variables'

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<DefaultThemeType>('light-theme')

  useEffect(() => {
    const currentTheme = storage.get(CURRENT_THEME) as DefaultThemeType
    if (currentTheme) {
      setTheme(currentTheme)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light-theme', 'dark-theme')
    root.classList.add(theme)
    root.setAttribute('data-theme', theme)
  }, [theme])

  const themeToggler = () => {
    const newTheme: DefaultThemeType = theme === 'light-theme' ? 'dark-theme' : 'light-theme'
    setTheme(newTheme)
    storage.set(CURRENT_THEME, newTheme)
  }

  return <ThemeContext.Provider value={{ theme, themeToggler }}>{children}</ThemeContext.Provider>
}
