import { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'

interface RequestComponentPropsType {
  icon: React.ReactNode
  RequestName: string
  count: string | number
  path?: string
}
export const RequestComponent = ({ icon, RequestName, count, path }: RequestComponentPropsType) => {
  const navigate = useNavigate()

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!path) {
      event.preventDefault()
      return
    }
    navigate(path)
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      className={`flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${path ? '' : 'cursor-default'}`}
    >
      <span className='flex items-center gap-4'>
        <span className='flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/5 text-slate-700'>{icon}</span>
        <span className='text-sm font-semibold text-slate-700'>{RequestName}</span>
      </span>
      <span className='text-lg font-semibold text-slate-900'>{count}</span>
    </button>
  )
}
