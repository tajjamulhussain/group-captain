import spinner from '@src/assets/icons/spinning-circles.svg'

export const Loader = () => {
  return (
    <div className='flex h-dvh w-dvw items-center justify-center'>
      <img src={spinner} alt='Loading-spinner' />
    </div>
  )
}
