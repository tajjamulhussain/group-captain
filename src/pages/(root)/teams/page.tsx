import { useNavigate } from 'react-router-dom'
import { TeamTable } from '@src/components/team/TeamTable/TeamTable'
import { Button } from '@src/components/ui/button'

const Teams = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='space-y-5'>
        <div>
          <Button className='text-sm' fullWidth onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Team
          </Button>
        </div>
        <TeamTable />
      </div>
    </>
  )
}

export default Teams
// name , decription , userArray
