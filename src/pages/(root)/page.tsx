import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/profile pic.webp'

export default function HomePage() {
  return (
    <div>
      <div>
        <div className='h-32 w-32'>
          <img src={dp} alt='Profile Picture' className='h-full w-full rounded-full object-cover' />
        </div>
        <h3 className='mt-2 w-32 text-center font-serif text-lg font-bold text-black/80'> Mr Captain </h3>
      </div>
      {/* checkout buttons */}
      <div className='m-auto flex max-w-[50%] gap-6'>
        <Button fullWidth shadow='sm' type='submit'>
          Check in
        </Button>
        <Button fullWidth shadow='md' type='submit'>
          Checkout
        </Button>
      </div>
    </div>
  )
}
