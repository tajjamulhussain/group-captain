import { ReactNode } from 'react'

interface TableProps {
  children: ReactNode
}

export const Table: React.FC<TableProps> = ({ children }) => {
  return (
    <div className='scrollbar relative w-full overflow-x-auto rounded-md shadow-medium'>
      <table className='w-full text-left text-sm text-forground-100 rtl:text-right'>{children}</table>
    </div>
  )
}
