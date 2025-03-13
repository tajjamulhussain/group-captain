import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { MsiTable } from '@src/components/msi/msiTable/MsiTable'
import { Button } from '@src/components/ui/button'

const page = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const MsiTableAcess =
    user?.roles[0]?.name === 'admin' ||
    user?.roles[0]?.name === 'hr' ||
    (user?.roles[0]?.name === 'manager' && user.department?.name === 'MSI')
  return (
    <>
      {MsiTableAcess && (
        <>
          <div className='flex justify-end'>
            <Button className='text-sm' shadow='sm' size='xs' onClick={() => navigate('msi-form')}>
              <Plus size={18} /> Create
            </Button>
          </div>

          <MsiTable />
        </>
      )}
    </>
  )
}

export default page
