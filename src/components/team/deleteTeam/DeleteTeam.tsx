import { useTeam } from '@src/hooks/useTeam'

// import { Button } from '@src/components/ui/button'
// import { Select } from '@src/components/ui/select/Select'

export const DeleteTeam = () => {
  const { team } = useTeam()
  console.log('teammm>>>>', team)
  return (
    <div>
      {/* <div className='text-center font-primary font-semibold'>Delete Roles</div>
    
          <Select
            label='Role'
            name='id'
            value={}
            options={}
            handleChange={(e) => handleTeamId(e)}
            required={true}
            selectText='Select Role'
          />
          <div className='mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
            <Button className='mt-3 text-sm' fullWidth shadow='sm' onClick={handleDeleteTeam} size='xs'>
              Delete Role
            </Button>
          </div> */}
    </div>
  )
}
