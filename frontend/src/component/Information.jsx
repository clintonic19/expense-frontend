import React from 'react'
import { IoFilterSharp, IoSearchOutline } from "react-icons/io5";

const Information = ({title, subTitle}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between py-8">
        <div className="mb-6">
            <h1 className="text-4xl font-semibold text-black dark:text-gray-300 mb-2">
                {title}
            </h1>
            <span className='text-gray-600 dark:text-gray-500'>{subTitle}</span>
        </div>

        {/* /search items */}
        <div className='flex items-center gap-4 md:gap-10 2xl:gap-20'>
          <div className='flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2'>
            <IoSearchOutline className='text-xl text-gray-500 dark:text-gray-400' />
            <input type="text" placeholder='Search...' className='bg-transparent outline-none text-gray-700 dark:text-gray-500' />
          </div>
          <button className='flex items-center gap-2 bg-black dark:bg-orange-800 py-2 px-4 rounded-md
           text-white hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors duration-300'>
            <IoFilterSharp size={25} />
            <span className='text-base'>Filter By</span>
          </button>
        </div>
    </div>
  )
}

export default Information
