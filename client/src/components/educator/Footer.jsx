import React from 'react';
import assets from '../../assets/assets';

const Footer = () => {
  return (
    <footer className="
      flex md:flex-row flex-col-reverse  /* Horizontal on md+ screens, vertical reversed on smaller screens */
      items-center justify-between         /* Center items vertically, space between left & right sections */
      text-left w-full px-8 border-t      /* Full width, padding, and top border */
    ">
      
      {/* Left Section: Logo + Copyright */}
      <div className='flex items-center gap-4'>
        {/* Logo: Hidden on small screens */}
        <img src={assets.logo} alt="logo" className='hidden md:block w-20' />

        {/* Vertical Divider: Hidden on small screens */}
        <div className='hidden md:block h-7 w-px bg-gray-500/60'></div>

        {/* Copyright text */}
        <p className='py-4 text-center text-xs md:text-sm text-gray-500'>
          Copyright 2025 © Edemy. All Right Reserved
        </p>
      </div>

      {/* Right Section: Social Media Icons */}
      <div className='flex items-center gap-3 max-md:mt-4'>
        {/* Facebook icon */}
        <a href="#">
          <img src={assets.facebook_icon} alt="Facebook" />
        </a>

        {/* Twitter icon */}
        <a href="#">
          <img src={assets.twitter_icon} alt="Twitter" />
        </a>

        {/* Instagram icon */}
        <a href="#">
          <img src={assets.instagram_icon} alt="Instagram" />
        </a>
      </div>

    </footer>
  );
};

export default Footer;

