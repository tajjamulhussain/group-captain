import { createContext } from 'react'
import { DefaultThemeType } from '@src/theme/types'

type ThemeContextType = {
  theme: DefaultThemeType
  themeToggler: () => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)
