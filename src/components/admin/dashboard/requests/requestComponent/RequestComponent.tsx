interface RequestComponentPropsType {
  icon: React.ReactNode
  RequestName: string
  count: string | number
}
export const RequestComponent = ({ icon, RequestName, count }: RequestComponentPropsType) => {
  return (
    <div className='flex items-center justify-between gap-3'>
      <div className='flex items-center gap-5'>
        {icon}
        <p className='font-primary text-medium font-semibold'>{RequestName}</p>
      </div>
      <span className='font text-lg font-bold'>{count}</span>
    </div>
  )
}
