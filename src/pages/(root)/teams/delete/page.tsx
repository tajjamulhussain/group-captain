import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTeam } from '@src/hooks/useTeam'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { team, handleDeleteTeam } = useTeam()
  const [teamId, setteamId] = useState<any>({ id: '' })

  const navigate = useNavigate()

  const handleDepartmentId = (e: any) => {
    const { value } = e.target
    const idd = team.find((nam) => nam.name === value)?.id
    setteamId({ id: idd })
  }
  const handleDelete = async () => {
    await handleDeleteTeam(`teams/${teamId.id}`)
    await navigate('/teams')
  }
  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Team</div>
      <Select
        label='Department'
        name='id'
        value={team.find((ro) => ro.id === teamId.id)?.name}
        options={team}
        handleChange={(e) => handleDepartmentId(e)}
        required={true}
        selectText='Select Department'
      />
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='mt-3 text-sm' fullWidth shadow='sm' onClick={handleDelete} size='xs'>
          Delete Team
        </Button>
      </div>
    </div>
  )
}
export default page
