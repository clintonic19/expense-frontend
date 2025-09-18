import React from 'react'
import Title from './Title';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Income', value: 4000000 },
  { name: 'Expense', value: 2500000 },
]

const COLORS = ['#FF5F1F', '#413ea0', '#8884d8', '#82ca9d', '#FF7518', 
                '#FFB800', '#FF5733', '#C70039', '#900C3F', '#581845'];
const DoughnutChart = () => {
  return (
    <div className='w-full md:w-1/3 flex flex-col items-center dark:bg-transparent'>
      <Title title="Overview" />
      <ResponsiveContainer width="100%" height={300}>
        <PieChart width={400} height={300}>
          <Tooltip/>
          <Legend/>
          {/* <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} fill="#FF7518" /> */}
          <Pie 
              data={data} 
              paddingAngle={8} 
              innerRadius={50} 
              outerRadius={85} 
              fill="#033077" 
              dataKey={"value"} 
              label={true}
              // nameKey={"name"} 
              // cx="50%" cy="50%" 
              // fill="#FF7518" 
           >
            {data.map((entry, index) =>(
                <Cell key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]} />
              ))}
           </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default DoughnutChart
