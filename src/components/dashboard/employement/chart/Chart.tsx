import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '@src/hooks'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export const Chart = () => {
  const { theme } = useTheme()
  const data = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Leads Generated',
        data: [100, 150, 160, 250, 100, 150, 160],

        backgroundColor: 'rgba(248,109,56,255)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        barThickness: 16,
        borderRadius: [10],
      },
      {
        label: 'aaa',
        data: [50, 100, 120, 200, 100, 120, 200],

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
      <div id='column-chart' className='h-[200px] !w-[100%] font-primary'>
        <Bar data={data} options={options} className='' />
      </div>
      <div className='flex justify-center gap-7'>
        <div className='flex items-center gap-1'>
          <p className='h-2 w-2 rounded-full bg-[#D6D6D6]'></p>
          <span className='font-primary text-xs font-semibold'>Bench</span>
        </div>
        <div className='flex items-center gap-1'>
          <p className='h-2 w-2 rounded-full bg-[#4CAF50]'></p>
          <span className='font-primary text-xs font-semibold'>Project</span>
        </div>
      </div>
    </div>
  )
}
