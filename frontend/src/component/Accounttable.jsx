import React from 'react'
import { FaBitcoin, FaBtc } from 'react-icons/fa';
import { RiVisaLine } from 'react-icons/ri';
import Title from './Title';

const data = [
  
  {
    name: "Crypto", 
    account: "1234****90", 
    amount: "100,000.00",
    icon: (
      <div className="w-12 h-12 bg-orange-600 text-white flex items-center justify-center rounded-full">
        <FaBtc size={26}/>
      </div>
    )
  },

  {
    name: "Paypal", 
    account: "1234****9999", 
    amount: "350,000.00",
    icon: (
      <div className="w-12 h-12 bg-emerald-600 text-white flex items-center justify-center rounded-full">
        <FaBitcoin size={26}/>
      </div>
    )
  },

  {
    name: "Visa Debit Card", 
    account: "8999****556", 
    amount: "560,000.00",
    icon: (
      <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full">
        < RiVisaLine size={26}/>
      </div>
    )
  },
  
  {
    name: "Master Card", 
    account: "8999****556", 
    amount: "125,000.00",
    icon: (
      <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full">
        <FaBtc size={26}/>
      </div>
    )
  },

]

const AccountTable = () => {
  return (
    <>
      <div className='w-full md:w-2/3 flex flex-col items-center dark:bg-transparent'>
        <Title title="Accounts Details" />
        <div className='w-full overflow-x-auto'>
          <table className='min-w-full  dark:bg-gray-800 shadow-md rounded-lg'>
            <thead>
              <tr className='bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'>
                <th className='px-6 py-3 text-left'>Account Name</th>
                <th className='px-6 py-3 text-left'>Account Number</th>
                <th className='px-6 py-3 text-right'>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className='border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'>
                  <td className='px-6 py-4 flex items-center gap-4 font-medium text-black dark:text-gray-400'>
                    {item.icon}
                    <span>{item.name}</span>
                  </td>
                  <td className='px-6 py-4 font-medium text-black dark:text-gray-400'>{item.account}</td>
                  <td className='px-6 py-4 text-right font-medium text-black dark:text-gray-400'>{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default AccountTable
