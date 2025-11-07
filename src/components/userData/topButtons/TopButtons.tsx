import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

const TopButtons = () => {
  const { userData } = useCheckin()
  const { user } = useAuth()
  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))
  return (
    <>
      {createUserAcess && (
        <div className='flex flex-wrap items-center justify-start gap-3 lg:justify-end'>
          <Link to={`/users/create-user/?id=${userData?.id}`}>
            <Button
              iconPlacement='end'
              icon='pen'
              size='lg'
              variant='outline'
              className='rounded-full border-slate-300 bg-white/80 px-6 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-slate-400 hover:bg-white hover:text-slate-900'
            >
              Update Profile
            </Button>
          </Link>
          <Link to={`/users/add-employement-feature/${userData?.id}`}>
            <Button
              iconPlacement='end'
              icon='plus'
              size='lg'
              color='secondary'
              className='rounded-full border-transparent bg-slate-900/90 px-6 py-2 text-sm font-semibold text-white shadow-md shadow-slate-900/20 hover:bg-slate-900'
            >
              Employment Form
            </Button>
          </Link>
        </div>
      )}
    </>
  )
}

export default TopButtons
