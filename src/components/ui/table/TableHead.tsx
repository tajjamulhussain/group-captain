// import { user } from '@src/contexts/checkinContext/CheckinContextType'

interface TableHeadProps {
  data: any
}

export const TableHead: React.FC<TableHeadProps> = ({ data }) => {
  return (
    <thead className='bg-bg-variant-200 bg-foreground-50 font-primary text-xs font-semibold'>
      <tr>
        {Object.entries(data)?.map(([key], i) => {
          const isLastColumn = i === Object.keys(data).length - 1
          const isStatusButton = key === 'Status Button' || key === 'status_button'
          
          return (
            <th
              key={'table-heading' + i}
              scope='col'
              className={`whitespace-nowrap px-3 py-3 ${
                isStatusButton ? 'sticky right-0 z-10 bg-slate-50 shadow-[inset_1px_0_0_0_rgb(226,232,240)]' : ''
              } ${!isLastColumn ? 'border-r-2 border-double border-divider' : ''}`}
            >
              {key.replace(/[_]/g, ' ')}
            </th>
          )
        })}
      </tr>
    </thead>
  )
}
