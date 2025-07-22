import { useCheckin } from '@src/hooks/useCheckin'

interface remoteOnsitePropsType {
  text1: string
  text2: string
  showCount?: boolean
}
export const RemoteOnsite = ({ text1, text2, showCount = false }: remoteOnsitePropsType) => {
  const { allUsers } = useCheckin()
  const relevantUsers = allUsers.filter((user) => user.employee_status === 'Permanent' || user.employee_status === 'Probation')

  const Enabled = relevantUsers.filter((user: any) => user.disable_ip_restriction)

  const Disabled = relevantUsers.filter((user: any) => !user.disable_ip_restriction)
  console.log(Enabled, 'fasd')
  console.log(Disabled, 'asdf')
  return (
    <div className='flex justify-center gap-7'>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#D6D6D6]'></p>
        <span className='font-primary text-xs font-semibold'>
          {text1} {showCount && <span className='font-primary text-medium font-semibold'> {Enabled.length}</span>}{' '}
        </span>
      </div>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#4CAF50]'></p>
        <span className='font-primary text-xs font-semibold'>
          {text2} {showCount && <span className='font-primary text-medium font-semibold'> {Disabled.length} </span>}{' '}
        </span>
      </div>
    </div>
  )
}
