import React from 'react'
import Title from './Title';
import { ComposedChart, Line, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const months = [
    {label: "January", income: 700000, expense: 40000},
    {label: "February", income: 100000, expense: 30000},
    {label: "March", income: 150000, expense: 20000},
    {label: "April", income: 600000, expense: 800000},
    {label: "May", income: 550000, expense: 100000},
    {label: "June", income: 1000000, expense: 200000},
    {label: "July", income: 670000, expense: 7000},
    {label: "August", income: 560000, expense: 10000},
    {label: "September", income: 200000, expense: 20000},
    {label: "October", income: 340000, expense: 60000},
    {label: "November", income: 590000, expense: 50000},
    {label: "December", income: 900000, expense: 6000},
  ];

const Chart = () => {
  return (
    <div className='w-full md:w-2/3 items-center'>
      <Title title="Monthly Transaction Breakdown" />

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={months}>
          <XAxis dataKey="label" />
          <YAxis dataKey={"income"} />
          <Tooltip  />
          <Legend  name={'Monthly Income vs Expense'} />
          <CartesianGrid stroke="#f5f5f5" />
          <Area type="monotone" dataKey={"expense"} fill="#033077" stroke="#8884d8" />
          <Bar dataKey={"income"} barSize={20} fill="#FF5F1F" />
          {/* <Line type="monotone" dataKey="expense" stroke="#ff7300" /> */}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Chart
