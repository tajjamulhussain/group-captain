import spinner1 from '@src/assets/icons/icons8-spinner.gif'
import spinner from '@src/assets/icons/spinning-circles.svg'
import { useTheme } from '@src/hooks'

export const Loader = () => {
  const { theme } = useTheme()

  return (
    <div className='w-vw flex h-dvh items-center justify-center'>
      {theme === 'light-theme' ?
        <img src={spinner1} alt='Loading-spinner' className='h-10 w-10' />
      : theme === 'dark-theme' ?
        <img src={spinner} alt='Loading-spinner' />
      : ''}
    </div>
  )
}
