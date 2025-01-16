import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '@src/hooks'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export const StaffTurnover = () => {
  const { theme } = useTheme()

  const data = {
    labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [
      {
        label: 'Progress',
        data: [100, 200, 150, 140, 230, 130, 200],
        backgroundColor: 'rgba(100,37,241,255)', // Light grey for the target bar
        barThickness: 20,
        borderRadius: [10],
      },
      {
        label: 'Target',
        data: [300, 300, 300, 300, 300, 300, 300], // Progress values
        backgroundColor: ' rgba(200, 200, 200, 0.5)', // Orange for the progress bar
        barThickness: 20,
        borderRadius: [10],
      },
    ],
  }

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (context: any) => {
            const datasetLabel = context.dataset.label
            const value = context.raw
            return `${datasetLabel}: ${value}`
          },
        },
      },
    },
    scales: {
      x: {
        stacked: true, // Enable stacking for the X-axis
        ticks: {
          color: theme === 'dark-theme' ? 'rgb(214 233 231)' : 'rgb(101 24 28)',
          stepSize: 5, // Set step size to 5 for the Y-axis
          beginAtZero: true, // Start the Y-axis at 0
        },
        grid: {
          color: theme === 'dark-theme' ? 'rgb(0 0 0)' : 'rgb(255 255 255)',
        },
      },
      y: {
        stacked: true, // Enable stacking for the Y-axis
        ticks: {
          color: theme === 'dark-theme' ? 'rgb(214 233 231)' : 'rgb(101 24 28)',
        },
        grid: {
          color: theme === 'dark-theme' ? 'rgb(0 0 0)' : 'rgb(255 255 255)',
        },
      },
    },
  }

  return (
    <div className='h-full w-full rounded-lg p-4 md:p-6'>
      {/* Chart */}
      <div id='column-chart' className='h-[300px] !w-[100%] font-primary'>
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}
