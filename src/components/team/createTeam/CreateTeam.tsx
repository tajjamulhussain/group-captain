import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCheckin } from '@src/hooks/useCheckin'
import { useTeam } from '@src/hooks/useTeam'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import MultiSelect from '@src/components/ui/multiSelect/MultiSelect'

export const CreateTeam = () => {
  const { allUsers: options } = useCheckin()
  const { createTeamApi } = useTeam()
  const [teamState, setTeamState] = useState({
    name: '',
    description: '',
    users: [] as number[],
  })
  const navigate = useNavigate()
  // const options = [
  //   { id: 1, value: 'apple', label: 'Apple' },
  //   { id: 2, value: 'banana', label: 'Banana' },
  //   { id: 3, value: 'cherry', label: 'Cherry' },
  //   { id: 4, value: 'date', label: 'Date' },
  // ]

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setTeamState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSelectionChange = (selectedValues: number[]) => {
    setTeamState((prevState) => ({
      ...prevState,
      users: [...new Set([...prevState.users, ...selectedValues])],
    }))
    console.log('Selected values:', selectedValues)
  }
  console.log('teamstate', teamState)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await createTeamApi('teams', teamState)
    await navigate('/teams')
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Create Team</div>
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
        <MultiSelect options={options} onChange={handleSelectionChange} />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' type='submit' fullWidth shadow='sm' size='xs'>
          Create Team
        </Button>
      </div>
    </form>
  )
}
