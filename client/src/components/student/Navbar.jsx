import React, { useContext } from "react";
import assets from "../../assets/assets.js";
import { Link } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext.jsx";

const Navbar = () => {
  // Access AppContext for navigation and educator status
  const { navigate, isEducator } = useContext(AppContext);

  // Determine if the current page is the course list page
  const isCourseListPage = location.pathname.includes("/course-list");

  // Clerk hooks for authentication
  const { openSignIn } = useClerk();
  const { user } = useUser(); // Get the logged-in user

  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 
      lg:px-36 border-b-2 border-gray-400/50 py-4 ${
        isCourseListPage ? "bg-white" : "bg-cyan-100/70"
      }`}
    >
      {/* Logo: clicking navigates to home */}
      <img
        onClick={() => {
          navigate("/");
        }}
        src={assets.logo}
        alt="Logo"
        className="w-28 lg:w-32 cursor-pointer"
      />

      {/* Desktop view */}
      <div className="hidden md:flex items-center gap-5 text-gray-500">
        <div className="flex items-center gap-5">
          {/* Links shown only if the user is logged in */}
          {user && (
            <>
              {/* Educator dashboard / Become educator */}
              <button
                onClick={() => {
                  navigate("/educator");
                }}
              >
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>
              | <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {/* User button or sign-up button */}
        {user ? (
          <UserButton /> // Clerk's user menu
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            Create Account
          </button>
        )}
      </div>

      {/* Mobile view */}
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-500">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs">
          {user && (
            <>
              <button
                onClick={() => {
                  navigate("/educator");
                }}
              >
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>
              | <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {/* Mobile user button or sign-in icon */}
        {user ? (
          <UserButton />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="Sign In" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;

