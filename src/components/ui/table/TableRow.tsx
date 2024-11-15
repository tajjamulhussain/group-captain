interface TableRowProps {
  data: { [key: string]: string }[]
}

export const TableRow: React.FC<TableRowProps> = ({ data }) => {
  return (
    <tbody>
      {data?.map((item, idx) => (
        <tr
          key={'table-row' + idx}
          className='group/tr border-b border-divider bg-bg-variant text-forground hover:bg-background-accent-400'
        >
          {Object.entries(item)?.map(([key, value], i) => (
            <td
              key={'table-data' + key + i}
              className={`whitespace-nowrap px-3 py-4 ${
                i !== Object.keys(item).length - 1 ?
                  'cs-transition border-r-2 border-double border-divider-200 hover:border-forground-100 group-hover/tr:border-forground-100'
                : ''
              }`}
            >
              {value}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  )
}
