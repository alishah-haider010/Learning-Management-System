import React from 'react';
import assets, { dummyEducatorData } from '../../assets/assets';
import { UserButton, useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Using dummy educator data (can be replaced with real API data)
  const educatorData = dummyEducatorData;

  // Get the currently logged-in user from Clerk
  const { user } = useUser();

  return (
    <div className="
      flex items-center justify-between       /* Horizontal layout, space between logo and user section */
      px-4 md:px-8                            /* Horizontal padding: small on mobile, larger on md+ screens */
      border-b border-gray-500 py-3           /* Bottom border with vertical padding */
    ">
      
      {/* Left Section: Logo linking to home */}
      <Link to={'/'}>
        <img src={assets.logo} alt="Logo" className='w-28 lg:w-32' />
      </Link>

      {/* Right Section: Greeting + user profile */}
      <div className='flex items-center gap-5 text-gray-500 relative'>
        {/* Greeting: shows user name if logged in, default text otherwise */}
        <p>Hi! {user ? user.fullName : 'Developers'}</p>

        {/* User profile button or default profile image */}
        {user ? (
          <UserButton />   // Clerk's user button for managing account
        ) : (
          <img className='max-w-8' src={assets.profile_img} alt="Default Profile" />
        )}
      </div>
    </div>
  );
};

export default Navbar;
