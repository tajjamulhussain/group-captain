import { themePlugin } from '@awal-solution/tailwind-theming'
import { flexiUI } from '@flexi-ui/theme'
import tailwindcssTypography from '@tailwindcss/typography'
import type { Config } from 'tailwindcss'
import tailwindcssAnimate from 'tailwindcss-animate'
import { fontFamily, theme } from './src/theme'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: fontFamily,
    },
  },
  plugins: [tailwindcssAnimate, tailwindcssTypography(), themePlugin(theme.get()), flexiUI()],
} satisfies Config
