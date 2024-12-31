import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/profile pic.webp'

export const Users = () => {
  const { authenticatedUser, handleLogout } = useAuth()

  const { handleAddRecord } = useCheckin()
  const handleCheckin = () => {
    handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
    console.log('check in')
  }
  const handleCheckout = () => {
    handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
  }
  //   console.log(authenticatedUser.isCheckInEnabled, 'enable')
  return (
    <div>
      <div className='flex w-fit flex-col align-middle'>
        <div className='h-32 w-32'>
          <img src={dp} alt='Profile Picture' className='h-full w-full rounded-full object-cover' />
        </div>
        <h3 className='mt-2 w-32 text-center font-serif text-lg font-bold capitalize text-black/80'>
          Mr {authenticatedUser.firstName}
        </h3>
        <Button size='sm' onClick={handleLogout} className='mt-1'>
          Log out
        </Button>
      </div>

      {/* checkout buttons */}
      <div className='m-auto flex max-w-[50%] gap-6'>
        <Button
          className={`${authenticatedUser.isCheckInEnabled ? 'cursor-not-allowed border-0 bg-gray-400 hover:bg-gray-400' : ''}`}
          fullWidth
          shadow='sm'
          onClick={handleCheckin}
          disabled={authenticatedUser.isCheckInEnabled}
        >
          Check in
        </Button>
        <Button fullWidth shadow='md' type='submit' onClick={handleCheckout}>
          Checkout
        </Button>
      </div>
      {/*  */}
      {/*  */}
      {/*  */}

      <div className='w-full max-w-sm rounded-lg border border-gray-200 shadow dark:border-gray-700 dark:bg-gray-800'>
        <div className='flex justify-end px-4 pt-4'>
          <button
            id='dropdownButton'
            data-dropdown-toggle='dropdown'
            className='inline-block rounded-lg p-1.5 text-sm text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-700'
            type='button'
          >
            <span className='sr-only'>Open dropdown</span>
            <svg className='h-5 w-5' aria-hidden='true' xmlns='http://www.w3.org/2000/svg' fill='currentColor' viewBox='0 0 16 3'>
              <path d='M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z' />
            </svg>
          </button>

          <div
            id='dropdown'
            className='z-10 hidden w-44 list-none divide-y divide-gray-100 rounded-lg bg-white text-base shadow dark:bg-gray-700'
          >
            <ul className='py-2' aria-labelledby='dropdownButton'>
              <li>
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white'
                >
                  Edit
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white'
                >
                  Export Data
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white'
                >
                  Delete
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className='flex flex-col items-center pb-10'>
          <img
            className='mb-3 h-24 w-24 rounded-full shadow-lg'
            src='/docs/images/people/profile-picture-3.jpg'
            alt='Bonnie image'
          />
          <h5 className='mb-1 text-xl font-medium text-gray-900 dark:text-white'>Bonnie Green</h5>
          <span className='text-sm text-gray-500 dark:text-gray-400'>Visual Designer</span>
          <div className='mt-4 flex md:mt-6'>
            <a
              href='#'
              className='inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'
            >
              Add friend
            </a>
            <a
              href='#'
              className='ms-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-700'
            >
              Message
            </a>
          </div>
        </div>
      </div>

      {/*  */}
      {/*  */}
      {/*  */}
      <h3>card</h3>
      <div></div>
    </div>
  )
}
