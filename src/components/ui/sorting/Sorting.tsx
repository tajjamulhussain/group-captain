interface SortingType {
  sortOrder?: 'asc' | 'dsc'
  data?: any
}
export const Sorting = ({ sortOrder, data }: SortingType) => {
  const sortedEmployees = [...data].sort((a, b) => {
    const idA = Number(a.employeeId)
    const idB = Number(b.employeeId)

    if (sortOrder === 'asc') {
      return idA - idB
    }
    return idB - idA
  })
  return sortedEmployees
}
