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
        <div className='flex justify-end gap-2'>
          <Link className='' to={`/users/create-user/?id=${userData?.id}`}>
            <Button iconPlacement='end' icon='pen' iconSize={10}>
              Update User
            </Button>
          </Link>
          <Link to={`/users/add-employement-feature/${userData?.id}`}>
            <Button iconPlacement='end' icon='plus'>
              Employement Form
            </Button>
          </Link>
        </div>
      )}
    </>
  )
}

export default TopButtons
