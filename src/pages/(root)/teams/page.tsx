import { useNavigate } from 'react-router-dom'
import { TeamTable } from '@src/components/team/TeamTable/TeamTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'manager', 'team', 'hr', 'employee'],
}

const Teams = ({ permissions }: PageProps) => {
  const navigate = useNavigate()
  const hasAccess = hasPermission(permissions, 'create:team')
  return (
    <>
      <div className='space-y-5'>
        {hasAccess && (
          <Button className='text-sm' fullWidth onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Team
          </Button>
        )}
        <TeamTable />
      </div>
    </>
  )
}

export default Teams
