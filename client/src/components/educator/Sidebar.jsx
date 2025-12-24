import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { NavLink } from 'react-router-dom';
import assets from '../../assets/assets';

const Sidebar = () => {
  // Get educator status from context
  const { isEducator } = useContext(AppContext);

  // Define the menu items for the sidebar
  const menuItems = [
    { name: 'Dashboard', path: '/educator', icon: assets.home_icon },
    { name: 'Add Course', path: '/educator/add-course', icon: assets.add_icon },
    { name: 'My Courses', path: '/educator/my-courses', icon: assets.my_course_icon },
    { name: 'Student Enrolled', path: '/educator/student-enrolled', icon: assets.person_tick_icon },
  ];

  // Render the sidebar only if the user is an educator
  return isEducator && (
    <div className="
      md:w-64 w-16                        /* Width: larger on medium+ screens, narrow on small screens */
      border-r min-h-screen                /* Right line and full height */
      text-base border-gray-500 py-2      /* Font size, border color, vertical padding */
      flex flex-col                        /* Stack items vertically */
    ">
      {/* Map through each menu item */}
      {menuItems.map((item) => (
        <NavLink
          to={item.path}                  // Link path
          key={item.name}                 // Unique key
          end={item.path === '/educator'} // Apply exact match for the dashboard route
        className={({ isActive }) => `
            flex items-center md:flex-row flex-col  /* Horizontal on medium+, vertical on small screens */
            md:justify-start justify-center         /* Align text left on medium+, center on small */
            py-3.5 md:px-10 gap-3                  /* Padding and spacing between icon and text */
            ${isActive
              ? 'bg-indigo-50 border-r-[6px] border-indigo-500/90'  // Active state styling
              : 'hover:bg-gray-100/90 border-r-[6px] border-white hover:border-gray-100/90' // Hover state
            }`}
        >

        {/* Icon for the menu item */}
       <img src={item.icon} alt="" className='w-6 h-6'/>

       {/* Menu text: visible only on medium+ screens */}
       <p  className='md:block hidden text-center'>{item.name}</p>
       </NavLink>
     ))}
    </div>
  )
}

export default Sidebar
