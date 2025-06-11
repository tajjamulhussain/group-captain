// import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
// import { useTheme } from '@src/hooks'
// import { usePerformance } from '@src/hooks/usePerformance'

// const themeColors = {
//   light: ['#e57373', '#81c784', '#64b5f6'], // Light theme colors
//   dark: ['#4CAF50', '#66bb6a', '#42a5f5'], // Dark theme colors
// }

// const BreakdownChart = () => {
//   const { PerformanceRecord } = usePerformance()
//   console.log('PerformanceRecord', PerformanceRecord)
//   const { theme } = useTheme()

//   const colors =
//     theme === 'dark-theme' ? themeColors['dark']
//     : theme === 'light-theme' ? themeColors['light']
//     : ['#000000'] // Fallback to black

//   const chartData = [
//     { name: 'Check-in/Out', weightedScore: PerformanceRecord?.breakdown.checkinCheckout.weightedScore },
//     { name: 'Leaves', weightedScore: PerformanceRecord?.breakdown.leaves.weightedScore },
//     { name: 'Working Hours', weightedScore: PerformanceRecord?.breakdown.workingHours.weightedScore },
//   ]

//   return (
//     <div className='col-span-12 sm:col-span-8'>
//       <h2 className='mb-2 text-center text-lg font-semibold'>Performance Breakdown</h2>
//       <ResponsiveContainer width='100%' height={300}>
//         <BarChart data={chartData}>
//           <XAxis dataKey='name' />
//           <YAxis domain={[0, 100]} />
//           <Tooltip />
//           <Bar dataKey='weightedScore'>
//             {chartData.map((entry, index) => {
//               console.log('entry', entry)
//               return (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={colors?.[index % colors.length] || '#000000'} // Safe fallback
//                 />
//               )
//             })}
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   )
// }

// export default BreakdownChart

// // import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// // const data = [
// //   { name: 'Check-in/Out', weightedScore: 27, color: '#f44336' },
// //   { name: 'Leaves', weightedScore: 45, color: '#4caf50' },
// //   { name: 'Working Hours', weightedScore: 15, color: '#2196f3' },
// // ]

// // const BreakdownChart = () => (
// //   <ResponsiveContainer width='100%' height={300}>
// //     <BarChart data={data}>
// //       <XAxis dataKey='name' />
// //       <YAxis />
// //       <Tooltip />
// //       <Bar dataKey='weightedScore'>
// //         {data.map((entry, index) => (
// //           <Cell key={`cell-${index}`} fill={entry.color} />
// //         ))}
// //       </Bar>
// //     </BarChart>
// //   </ResponsiveContainer>
// // )

// // export default BreakdownChart
