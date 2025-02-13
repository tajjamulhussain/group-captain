import spinner1 from '@src/assets/icons/icons8-spinner.gif'
import spinner from '@src/assets/icons/spinning-circles.svg'
import { useTheme } from '@src/hooks'

export const Loader = () => {
  const { theme } = useTheme()
  console.log('theme', theme)
  return (
    <div className='flex h-dvh w-dvw items-center justify-center'>
      {theme === 'light-theme' ?
        <img src={spinner1} alt='Loading-spinner' />
      : theme === 'dark-theme' ?
        <img src={spinner} alt='Loading-spinner' />
      : ''}
    </div>
  )
}
