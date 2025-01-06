import { ReactNode } from 'react'

interface TableProps {
  children: ReactNode
}

export const Table: React.FC<TableProps> = ({ children }) => {
  return (
    <div className='relative w-full overflow-x-auto rounded-md shadow-medium scrollbar'>
      <table className='text-forground-100 w-full text-left text-sm rtl:text-right'>{children}</table>
    </div>
  )
}
