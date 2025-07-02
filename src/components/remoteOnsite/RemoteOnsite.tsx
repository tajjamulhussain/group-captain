import { useCheckin } from "@src/hooks/useCheckin"

interface remoteOnsitePropsType {
  text1: string
  text2: string
  showCount?:boolean
}
export const RemoteOnsite = ({ text1, text2,showCount=false }: remoteOnsitePropsType) => {
  const { allUsers } = useCheckin()
    const Enabled = allUsers.filter((users) => (users.disable_ip ? 1 : 0) === 1)
    const Disabled = allUsers.filter((users) => (users.disable_ip ? 1 : 0) !== 1)
  return (
    <div className='flex justify-center gap-7'>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#D6D6D6]'></p>
        <span className='font-primary text-xs font-semibold'>{text1} {showCount &&  <span className="font-semibold font-primary text-medium"> {Enabled.length}</span>}  </span>
      </div>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#4CAF50]'></p>
        <span className='font-primary text-xs font-semibold'>{text2} {showCount && <span className="font-semibold text-medium font-primary"> {Disabled.length}  </span> }  </span>
      </div>
    </div>
  )
}
