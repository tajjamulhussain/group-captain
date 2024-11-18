interface TableRowProps {
  data: { [key: string]: string }[]
  searchQuery: string
}

export const TableRow: React.FC<TableRowProps> = ({ data, searchQuery }) => {
  const highlightText = (text: any) => {
    if (!searchQuery) return text

    const textStr = text ? text.toString() : ''
    const regex = new RegExp(`(${searchQuery})`, 'gi')
    const parts = textStr.split(regex)

    return parts.map((part: any, index: any) =>
      part.toLowerCase() === searchQuery ?
        <span key={index} style={{ backgroundColor: 'yellow' }}>
          {part}
        </span>
      : part,
    )
  }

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
              {highlightText(value)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  )
}
