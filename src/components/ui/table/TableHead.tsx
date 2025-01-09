import { user } from '@src/contexts/checkinContext/CheckinContextType'

interface TableHeadProps {
  // data: { [key: string]: string }
  data: user
}

export const TableHead: React.FC<TableHeadProps> = ({ data }) => {
  return (
    <thead className='bg-bg-variant-200 bg-foreground-50 font-primary text-xs font-semibold uppercase'>
      <tr>
        {Object.entries(data)?.map(([key], i) => (
          <th
            key={'table-heading' + i}
            scope='col'
            className={`whitespace-nowrap px-3 py-3 ${i !== Object.keys(data).length - 1 ? 'border-r-2 border-double border-divider' : ''}`}
          >
            {key.replace(/[-_]/g, ' ')}
          </th>
        ))}
      </tr>
    </thead>
  )
}
