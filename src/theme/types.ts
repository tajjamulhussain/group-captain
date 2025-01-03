import { ThemeColors } from './colors/types'

export type DefaultThemeType = 'light-theme' | 'dark-theme'

export type BaseThemeUnit = {
  'x-small'?: string
  small?: string
  medium?: string
  large?: string
}

export type FontThemeUnit = BaseThemeUnit & {
  tiny?: string
}

export interface LayoutTheme {
  fontSize?: FontThemeUnit
  lineHeight?: FontThemeUnit
  radius?: BaseThemeUnit
  disabledOpacity?: string | number
  hoverOpacity?: string | number
  dividerWeight?: string
  borderWidth?: BaseThemeUnit
  boxShadow?: BaseThemeUnit
}

export type ConfigTheme = {
  extend?: 'light-theme' | 'dark-theme'
  layout?: LayoutTheme
  colors?: Partial<ThemeColors>
}

export type ConfigThemes = Record<string, ConfigTheme>
