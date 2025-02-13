import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCheckin } from '@src/hooks/useCheckin'
import { useTeam } from '@src/hooks/useTeam'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import MultiSelect from '@src/components/ui/multiSelect/MultiSelect'

const page = () => {
  const { handleUpdateTeam, team, fetchAllTeam, fetchTeam, teamMembers } = useTeam()
  const { fetchAllRecord, allUsers } = useCheckin()
  const [teamId, setTeamId] = useState<{ id: string | number }>({ id: '' })
  const [teamState, setTeamState] = useState({
    name: '',
    description: '',
    users: [] as number[],
  })

  const navigate = useNavigate()

  useEffect(() => {
    fetchAllTeam('teams')
    fetchAllRecord('users')
  }, [])

  useEffect(() => {
    if (teamId.id) {
      fetchTeam(`teams/${teamId.id}`)
    }
  }, [teamId.id])
  useEffect(() => {
    if (teamId.id && teamMembers) {
      setTeamState({
        name: teamMembers.name || '',
        description: teamMembers.description || '',
        users: teamMembers.users?.map((user) => user.id) || [],
      })
    }
  }, [teamId.id, teamMembers])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setTeamState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleTeamId = async (e: any) => {
    const { value } = e.target
    const idd = team.find((nam) => nam.name === value)?.id
    if (idd) {
      setTeamId({ id: idd })
    }
  }

  const handleSelectionChange = (selectedValues: number[]) => {
    setTeamState((prevState) => ({
      ...prevState,
      users: [...new Set([...prevState.users, ...selectedValues])],
    }))
    console.log('Selected values:', selectedValues)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleUpdateTeam(`teams/${teamId.id}`, teamState)
    await navigate('/teams')
  }

  console.log('isssdddd', teamId)
  console.log('single teaam', teamState)

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Update Team</div>
      <div className='col-span-12 sm:col-span-12'>
        <div className='space-y-1.5'>
          <label className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
            Select Team
          </label>
          <select
            name={teamState.name}
            value={team.find((ro) => ro.id === teamId.id)?.name}
            onChange={(e) => handleTeamId(e)}
            className={
              'text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
            }
          >
            <option value=''> select Team </option>
            {team?.map((option, index) => {
              return (
                <option key={`${name}-${index}`} value={option.name}>
                  {option.name}
                </option>
              )
            })}
          </select>
        </div>
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={teamState?.name}
          placeholder='Name'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='description'
          name='description'
          type='text'
          label='Description'
          value={teamState?.description}
          placeholder='Description'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12'>
        <MultiSelect teamStateUsers={teamState.users} options={allUsers} onChange={handleSelectionChange} />
      </div>
      <div className='col-span-12'>
        <p>
          {' '}
          Selected members are :{' '}
          {teamState.users
            .map((userId) => allUsers.find((user) => user.id === userId)?.first_name)
            .filter(Boolean)
            .join(', ')}{' '}
        </p>
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' type='submit' fullWidth shadow='sm' size='xs'>
          Update Team
        </Button>
      </div>
    </form>
  )
}
export default page
