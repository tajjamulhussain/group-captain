import { useNavigate } from 'react-router-dom'
import { DesignationTable } from '@src/components/designation/designationTable/DesignationTable'
import { Button } from '@src/components/ui/button'

const Designation = () => {
  const navigate = useNavigate()
  return (
    <>
      <div>
        <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
          Create Designation
        </Button>
      </div>
      <DesignationTable />
    </>
  )
}

export default Designation
