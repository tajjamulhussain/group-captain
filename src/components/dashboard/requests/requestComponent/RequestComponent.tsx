interface RequestComponentPropsType {
  icon: React.ReactNode
  RequestName: string
  count: string
}
export const RequestComponent = ({ icon, RequestName, count }: RequestComponentPropsType) => {
  return (
    <div className='flex items-center justify-between gap-3 border-b-2'>
      <div className='flex gap-5'>
        {icon}
        <p className='text-lg font-semibold'>{RequestName}</p>
      </div>
      <span className='text-lg font-bold'>{count}</span>
    </div>
  )
}
