import spinner from '@src/assets/icons/spinning-circles.svg'

export const Loader = () => {
  return (
    <div className='flex h-full w-full items-center justify-center'>
      <img src={spinner} alt='Loading-spinner' />
    </div>
  )
}
