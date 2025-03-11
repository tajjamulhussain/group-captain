// import { useEffect } from 'react'
// import { useEffect } from 'react'
import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '@src/hooks'
// import { useCheckin } from '@src/hooks/useCheckin'
// import { useCheckin } from '@src/hooks/useCheckin'
import { RemoteOnsite } from '@src/components/remoteOnsite/RemoteOnsite'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export const EmployeeChart = () => {
  const { theme } = useTheme()
  // const { fetchHistory, history } = useCheckin()

  // useEffect(() => {
  //   fetchHistory('/attendence/history')
  // }, [])

  // console.log('all users history>>>>', history)
  const data = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Leads Generated',
        data: [90, 90, 90, 90, 90, 90, 90],
        backgroundColor: 'rgba(248,109,56,255)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        barThickness: 16,
        borderRadius: [10],
      },
      {
        label: 'aaa',
        data: [25, 15, 45, 60, 35, 60, 70],

        backgroundColor: 'rgba(248,207,193,255)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        barThickness: 16,
        borderRadius: [10],
      },
    ],
  }

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: false,
        position: 'top' as const,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          color: theme === 'dark-theme' ? 'rgb(214 233 231)' : 'rgb(101 24 28)', // Y-axis labels color
        },
        grid: {
          color: theme === 'dark-theme' ? 'rgb(0 0 0)' : 'rgb(255 255 255)', // X-axis grid line color
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: theme === 'dark-theme' ? 'rgb(214 233 231)' : 'rgb(101 24 28)', // Y-axis labels color
        },
        grid: {
          color: theme === 'dark-theme' ? 'rgb(0 0 0)' : 'rgb(255 255 255)', // Y-axis grid line color
        },
      },
    },
  }

  return (
    <div className='flex h-full w-full flex-col gap-1 rounded-lg'>
      {/* Chart */}
      <div id='column-chart' className='h-[200px] !w-[100%]'>
        <Bar data={data} options={options} className='' />
      </div>
      <RemoteOnsite text1='Bench' text2='Project' />
    </div>
  )
}
