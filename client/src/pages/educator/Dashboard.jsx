// Import required React hooks
import React, { useContext, useEffect, useState } from "react";

// Import global App Context
import { AppContext } from "../../context/AppContext";

// Import assets and dummy dashboard data
import assets, { dummyDashboardData } from "../../assets/assets";

// Loading component
import Loading from "../../components/student/Loading";

const Dashboard = () => {
  // Get currency symbol from context
  const { currency } = useContext(AppContext);

  // State to store dashboard data
  const [dashboardData, setDashboardData] = useState(null);

  // Fetch dashboard data (dummy data for now)
  const fetchDashboardData = async () => {
    setDashboardData(dummyDashboardData);
  };

  // Load dashboard data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // If data is available, show dashboard
  return dashboardData ? (
    <div className="min-h-screen flex flex-col gap-8 md:p-8 p-4 pt-8">

      {/* TOP SUMMARY CARDS */}
      <div className="flex flex-wrap gap-5 items-center">
        
        {/* Total Enrollments */}
        <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-58 rounded-md">
          <img src={assets.patients_icon} alt="patients_icon" />
          <div>
            <p className="text-2xl font-medium text-gray-600">
              {dashboardData?.enrolledStudentsData?.length || 0}
            </p>
            <p className="text-base text-gray-500">Total Enrollments</p>
          </div>
        </div>

        {/* Total Courses */}
        <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-58 rounded-md">
          <img src={assets.appointments_icon} alt="appointments_icon" />
          <div>
            <p className="text-2xl font-medium text-gray-600">
              {dashboardData.totalCourses}
            </p>
            <p className="text-base text-gray-500">Total Courses</p>
          </div>
        </div>

        {/* Total Earnings */}
        <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-58 rounded-md">
          <img src={assets.earning_icon} alt="earning_icon" />
          <div>
            <p className="text-2xl font-medium text-gray-600">
              {currency}{dashboardData.totalEarnings}
            </p>
            <p className="text-base text-gray-500">Total Earnings</p>
          </div>
        </div>
      </div>

      {/* ENROLLMENTS LIST SECTION */}
      <div>
        <h2 className="pb-4 text-lg font-medium">Latest Enrolments</h2>

        {/* Desktop table view */}
        <div className="hidden md:block w-full overflow-x-auto rounded-md bg-white border border-gray-500/20">
          <table className="min-w-max w-full table-auto">
            <thead className="text-gray-900 border-b border-gray-500/20 text-sm text-left">
              <tr>
                <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">#</th>
                <th className="px-4 py-3 font-semibold">Student Name</th>
                <th className="px-4 py-3 font-semibold">Course Title</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-500">
              {dashboardData?.enrolledStudentsData?.map((item, index) => (
                <tr key={index} className="border-b border-gray-500/20">
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    {index + 1}
                  </td>
                  <td className="md:px-4 px-2 py-3 flex items-center space-x-3">
                    <img
                      src={assets.patients_icon}
                      alt="Profile"
                      className="w-9 h-9 rounded-full"
                    />
                    <span className="truncate">{item.student.name}</span>
                  </td>
                  <td className="px-4 py-3 truncate">
                    {item.courseTitle}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile card view */}
        <div className="block md:hidden space-y-4">
          {dashboardData?.enrolledStudentsData?.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-md p-4 shadow-sm bg-white"
            >
              <div className="text-sm text-gray-500 mb-1">#{index + 1}</div>
              <div className="flex items-center gap-3">
                <img
                  src={assets.patients_icon}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <div className="font-medium text-gray-800">
                    {item.student.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {item.courseTitle}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  ) : (
    // Show loader while data is loading
    <Loading />
  );
};

export default Dashboard;
