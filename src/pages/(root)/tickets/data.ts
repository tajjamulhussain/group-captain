import { DatePick } from '@src/components/ui/datePick/DatePick'

interface Field {
  label: string
  label1?: string
  value?: string
  type?: 'text' | 'date'
  name?: string
  component?: React.ComponentType<any>
}

export const departments: Record<string, Field[]> = {
  MSI: [
    {
      label: 'Request for Check In Time',
      label1: 'Check In Date',
      value: 'checkInTime',
      component: DatePick,
      type: 'date',
      name: 'checkInTime',
    },
    {
      label: 'Request for Check Out Time',
      label1: 'Check Out Date',
      value: 'checkOutTime',
      component: DatePick,
      type: 'date',
      name: 'checkOutTime',
    },
    {
      label: 'Request for Break In Time',
      label1: 'Break In Date',
      value: 'breakInTime',
      component: DatePick,
      type: 'date',
      name: 'breakInTime',
    },
    {
      label: 'Request for Break Out Time',
      label1: 'Break Out Date',
      value: 'breakOutTime',
      component: DatePick,
      type: 'date',
      name: 'breakOutTime',
    },

    { label: 'Request for Mouse', type: 'text', name: 'mouse', value: 'mouse' },
    { label: 'Request for LCD', type: 'text', name: 'lcd', value: 'lcd' },
  ],
  HR: [
    { label: 'Request for Offer Letter', type: 'text', name: 'offerLetter', value: 'offerLetter' },
    { label: 'Request for Employment Proof Letter', type: 'text', name: 'employmentProof', value: 'employmentProof' },
    {
      label: 'Request for Extra Work Day',
      label1: 'Extra Work Date',
      value: 'extraWorkDay',
      component: DatePick,
      type: 'date',
      name: 'extraWorkDay',
    },
  ],
  Admin: [
    { label: 'Request for Chair', type: 'text', name: 'chair', value: 'chair' },
    { label: 'Request for Table', type: 'text', name: 'table', value: 'table' },
    { label: 'Others', type: 'text', name: 'other', value: 'other' },
  ],
}
