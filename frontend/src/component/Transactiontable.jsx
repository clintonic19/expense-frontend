import React from 'react'
import Title from './Title'

const data = [

  { date: '2023-01-01', name: 'Sunny Bipi', amount: '$100.00', source: 'Bank Transfer', status: 'Completed' },
  { date: '2023-01-02', name: 'Jane Smith', amount: '$200.00', source: 'Credit Card', status: 'Pending' },
  { date: '2023-01-03', name: 'Alice Johnson', amount: '$150.00', source: 'PayPal', status: 'Failed' },
  { date: '2023-01-04', name: 'Bob Brown', amount: '$300.00', source: 'Cash', status: 'Completed' },
  { date: '2023-01-05', name: 'Charlie White', amount: '$250.00', source: 'Bank Transfer', status: 'Pending' },
  { date: '2023-01-06', name: 'Tonye Babbo', amount: '$400.00', source: 'Credit Card', status: 'Completed' },
  { date: '2023-01-07', name: 'Tremendous', amount: '$350.00', source: 'PayPal', status: 'Failed' },
  { date: '2023-01-08', name: 'Pammy Goerge', amount: '$500.00', source: 'Cash', status: 'Completed' },
  { date: '2023-01-09', name: 'Ogbolo Tamuno', amount: '$600.00', source: 'Bank Transfer', status: 'Pending' },
  { date: '2023-01-10', name: 'Hank Purple', amount: '$700.00', source: 'Credit Card', status: 'Completed' },
  { date: '2023-01-11', name: 'Ivy Orange', amount: '$800.00', source: 'PayPal', status: 'Failed' },
  { date: '2023-01-12', name: 'Jack Pink', amount: '$900.00', source: 'Cash', status: 'Completed' },
]

const Transactiontable = () => {
  return (
    <>
    <div className='w-full py-20 md:w-2/3'>
      <Title title="Transactions History" />

      <div className="over-flow-x-auto mt-5">
        <table className='w-full'>
          {/* Table Header */}
          <thead className='w-full border-b border-gray-300 dark:border-gray-700'>
            <tr className='w-full text-black text-left dark:text-gray-400 text-sm font-semibold'>
              <th className='py-2'>Date</th>
              <th className='py-2'>Name</th>
              <th className='py-2'>Amount</th>
              <th className='py-2'>Source</th>
              <th className='py-2'>Status</th>
            </tr>
          </thead>

          <tbody>

            {/* Table Body */}
            {/* <tr className='border-b border-gray-300 dark:border-gray-600'> */}

              {data.slice(0,10).map((transaction, index) => (
                <tr key={index} className='border-b border-gray-300 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-500 hover:bg-gray-300/10'>
                  <td className='py-2 px-2 font-medium text-black dark:text-gray-400'>{transaction.date}</td>
                  <td className='py-2 px-2 font-medium text-black dark:text-gray-400'>{transaction.name}</td>
                  <td className='py-2 px-2 font-medium text-black dark:text-gray-400'>{transaction.amount}</td>
                  <td className='py-2 px-2 font-medium text-black dark:text-gray-400'>{transaction.source}</td>
                  <td className={`py-2 px-2 font-medium ${transaction.status === 'Completed' ? 'text-green-500' : transaction.status === 'Pending' ? 'text-yellow-500' : 'text-red-500'} font-semibold`}>
                    {transaction.status}
                  </td>
                </tr>
              ))}
            {/* </tr> */}
          </tbody>

        </table>
      </div>
    </div>
      
    </>
  )
}

export default Transactiontable
