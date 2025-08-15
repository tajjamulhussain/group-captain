import { useNavigate } from 'react-router-dom'

interface RequestComponentPropsType {
  icon: React.ReactNode
  RequestName: string
  count: string | number
  path?: string
}
export const RequestComponent = ({ icon, RequestName, count, path }: RequestComponentPropsType) => {
  const navigate = useNavigate()

  return (
    <div
      className={`flex items-center justify-between gap-3 ${path ? 'cursor-pointer' : ''}`}
      onClick={() => {
        navigate(path ? path : '')
      }}
    >
      <div className='flex items-center gap-5'>
        {icon}
        <p className='font-primary text-medium font-semibold'>{RequestName}</p>
      </div>
      <span className='font text-lg font-bold'>{count}</span>
    </div>
  )
}
