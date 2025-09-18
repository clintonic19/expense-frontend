import React from 'react'
import Navbar from './Navbar';

// const closeSidebar = () => {
//     dispatch(toggleSideBar(false));
//   };

//   const NavLink = ({el}) => (
//     <Link
//       to={el.link}
//       onClick={closeSidebar} // Call closeSidebar instead of toggleSideBar
//       className={clsx(
//         'w-full lg:w-4/4 flex gap-2 px-3 py-2 rounded-lg items-center text-gray-700 text-base hover:bg-gray-200',
//         path === (el.link.split('/')[1] || "") ? 'bg-orange-700 text-white' : ''
//       )}
//     >
//       {el.icon}
//       <span className='hover:text-orange-400'>{el.label}</span>
//     </Link>
//   );
const Sidebar = () => {
  return (
    <div className='w-full h-full flex flex-col gap-6 p-5'>
      <h1 className='flex gap-1 items-center'>
        <p className='bg-orange-700 p-2 rounded-full'>
          {/* <MdOutlineAddTask className='text-white text-2xl font-black' /> */}
        </p>
        <span className='text-2xl font-bold text-orange-700'>Taskly</span>
      </h1>

      <div className='flex-1 flex flex-col gap-y-5 py-8'>
        {/* {sidebarLinks.map(link => (
          <NavLink key={link.label} el={link} />
        ))} */}
      </div>
      <Navbar/>

      <div>
        <button className='w-full flex gap-2 p-2 items-center text-lg text-gray-700 '>
          {/* <MdSettings /> */}
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar
