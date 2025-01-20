interface remoteOnsitePropsType {
  text1: string
  text2: string
}
export const RemoteOnsite = ({ text1, text2 }: remoteOnsitePropsType) => {
  return (
    <div className='flex justify-center gap-7'>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#D6D6D6]'></p>
        <span className='font-primary text-xs font-semibold'>{text1}</span>
      </div>
      <div className='flex items-center gap-1'>
        <p className='h-2 w-2 rounded-full bg-[#4CAF50]'></p>
        <span className='font-primary text-xs font-semibold'>{text2}</span>
      </div>
    </div>
  )
}
