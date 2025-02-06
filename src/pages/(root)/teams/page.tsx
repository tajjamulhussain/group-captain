import { useNavigate } from 'react-router-dom'
import { TeamTable } from '@src/components/team/TeamTable/TeamTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'manager', 'team', 'hr', 'employee'],
}

const Teams = ({ permissions }: PageProps) => {
  const navigate = useNavigate()

  const createTeamAccess = hasPermission(permissions, 'create:team')
  const viewTeamAccess = hasPermission(permissions, 'view:team')

  return (
    <>
      <div className='space-y-5'>
        {createTeamAccess && (
          <Button className='text-sm' fullWidth onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Team
          </Button>
        )}
        {viewTeamAccess && <TeamTable />}
      </div>
    </>
  )
}

export default Teams
