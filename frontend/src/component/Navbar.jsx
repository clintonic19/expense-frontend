import React, { useState } from 'react'
import { RiCurrencyFill } from "react-icons/ri";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import ThemeSwitch from './ThemeSwitch';


const linkData = [
    "Dashboard",
    "Transactions",
    "Accounts",
    "Settings"
]
const Navbar = () => {
    // This component can be used to display the navigation links
 const [selected, setSelected] = useState();
    return (
    <>
      <div className='w-full flex justify-between items-center px-6'>
      <div className='flex items-center gap-2 cursor-pointer pt-4'>
        <div className='w-10 h-10 md:w-12 md:h-12 flex
        items-center justify-center rounded-full bg-orange-700 pt'>
            <RiCurrencyFill className="text-white text-3xl hover:animate-spin" />
            </div>
        <span className='text-xl font-bold text-black dark:text-white'>Finance MGT</span>
      </div>

      {/* MAPPING OVER THE LINKDATA */}
        <div className='hidden md:flex items-center gap-4'>
            {
                linkData.map((link, index) => (
                    <span 
                        key={index} 
                        className={`${index === selected ? 'bg-orange-700 text-white' 
                            : 'text-gray-700 dark:text-gray-500'}text-base font-semibold text-black dark:text-white cursor-pointer 
                            px-4 py-2 rounded-full hover:bg-orange-700 hover:text-white `}
                        onClick={() => setSelected(index)}
                    >
                        {link}
                    </span>
                ))
            }
        </div>

{/* <ThemeSwitcher/> */}
        <div className='flex items-center gap-10 2xl:gap-20'>
          <ThemeSwitch/>

          {/* AVATAR Place Holder */}
            <div className='flex items-center justify-center gap-2'>
                <img src="../avatar.png" alt="" className='w-10 h-10 md:w-12 md:h-12 rounded-full object-cover cursor-pointer' />
                
                <div className='hidden md:block'>
                    <p className='text-lg font-medium text-black dark:text-gray-400'>username</p>
                    <span className='text-sm text-gray-700 dark:text-gray-500'>user@example.com</span>
                </div>
            </div>
            <MdOutlineKeyboardArrowDown className='hidden md:block text-2xl text-gray-500 dark:text-gray-400 cursor-pointer' />
        </div>
      </div>
    </>
  )
}

export default Navbar
