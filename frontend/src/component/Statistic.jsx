import React from 'react'
import { BsCurrencyDollar, BsCashCoin } from "react-icons/bs";
import { SiCashapp } from "react-icons/si";
import { IoMdArrowUp, IoMdArrowDown } from "react-icons/io";

const ICON_STYLES = [
  "bg-orange-700 text-blue-800",
  "bg-emerald-300 text-emerald-800",
  "bg-rose-300 text-rose-800",
];

const data =  [
  {
    label: "Your Total Balance",
    amount: "100,020.00",
    // amount: dt?.balance,
    increase: 10.9,
    icon: <BsCurrencyDollar size={26} />,

  },
  {
    label: "Total Income",
    amount: "150,010.00",
    // amount: dt?.income,
    icon: <BsCashCoin size={26} />,
    increase: 8.9,
  },
  {
    label: "Total Expense",
    amount: "50,010.00",
    // amount: dt?.expense,
    icon: <SiCashapp size={26} />,
    increase: -10.9,
  },
] 

const Statistic = () => {
  
  return (
    <div className='flex flex-col md:flex-row justify-between items-center gap-8 2xl:gap-30 mb-10'>
      {/* MAPPING OVER THE ITEMS OR DATA */}
      {data.map((item, index) => (
        <div key={index} className={`2xl:min-w-96 dark:bg-slate-800 w-full items-center justify-between
        gap-4 px-4 md:px-8 py-12 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-gray-700 text-white`}>
          <div className='flex items-center gap-4 '>
            <div className={`w-12 h-12 flex items-center justify-center rounded-full ${ICON_STYLES[index]} text-white`}>
              {item.icon}
            </div>
            <div className='space-y-3'>
              <span className='text-lg font-medium'>{item.label}</span>
              <p className='text-2xl font-bold 2xl:text-3xl'>{item.amount}</p>
              <p className={`text-sm ${item.increase > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {item.increase > 0 ? <IoMdArrowUp /> : <IoMdArrowDown/>}
                {Math.abs(item.increase)}%
                {/* {item.increase > 0 ? `+${item.increase}%` : `${item.increase}%`} */}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Statistic
