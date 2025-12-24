// Import React
import React from "react";

// Outlet for nested routes
import { Outlet } from "react-router-dom";

// Layout components
import Navbar from "../../components/educator/Navbar";
import Sidebar from "../../components/educator/Sidebar";
import Footer from "../../components/educator/Footer";

const Admin = () => {
  return (
    // Main admin layout
    <div className="text-default min-h-screen bg-white flex flex-col">

      {/* Top navigation bar */}
      <Navbar />

      {/* Sidebar + main content */}
      <div className="flex flex-1">
        <Sidebar />

        {/* Render nested routes here */}
        <div className="flex-1">
          <Outlet />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Admin;

