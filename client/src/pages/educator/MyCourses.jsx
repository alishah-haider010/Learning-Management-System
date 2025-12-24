// Import React hooks
import React, { useContext, useEffect, useState } from "react";

// Import global App Context
import { AppContext } from "../../context/AppContext";

// Loading component
import Loading from "../../components/student/Loading";

const MyCourses = () => {
  // Get currency and all courses from context
  const { currency, allCourses } = useContext(AppContext);

  // Local state to store courses
  const [courses, setCourses] = useState([]);

  // Update courses when allCourses changes
  useEffect(() => {
    setCourses(allCourses || []);
  }, [allCourses]);

  // Show loader if no courses available
  if (!courses.length) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen flex flex-col md:p-8 p-4 pt-8">
      <div className="w-full">
        <h2 className="pb-4 text-lg font-medium">My Courses</h2>

        {/* Desktop table view */}
        <div className="hidden md:block w-full overflow-x-auto rounded-md bg-white border border-gray-200">
          <table className="min-w-max w-full table-auto">
            <thead className="text-gray-900 border-b border-gray-200 text-sm text-left">
              <tr>
                <th className="px-4 py-3 font-semibold">All Courses</th>
                <th className="px-4 py-3 font-semibold">Earnings</th>
                <th className="px-4 py-3 font-semibold">Students</th>
                <th className="px-4 py-3 font-semibold">Published on</th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-500">
              {courses.map((course, index) => {
                // Calculate total students
                const studentsCount = Number(
                  course.enrolledStudents?.length || 0
                );

                // Course price and discount
                const price = Number(course.coursePrice || 0);
                const discount = Number(course.courseDiscount || 0);

                // Calculate discounted price
                const discountedPrice =
                  price - (discount * price) / 100;

                // Calculate total earnings
                const earnings = Math.floor(
                  studentsCount * discountedPrice
                );

                return (
                  <tr
                    key={course._id || index}
                    className="border-b border-gray-200"
                  >
                    <td className="px-4 py-3 flex items-center space-x-3 truncate">
                      <img
                        src={course.courseThumbnail}
                        alt={course.courseTitle}
                        className="w-16"
                      />
                      <span className="block md:truncate text-sm text-gray-800">
                        {course.courseTitle}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      {currency}
                      {earnings}
                    </td>

                    <td className="px-4 py-3">{studentsCount}</td>

                    <td className="px-4 py-3">
                      {new Date(course.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile card view */}
        <div className="block md:hidden space-y-4">
          {courses.map((course, index) => {
            // Same calculations for mobile view
            const studentsCount = Number(
              course.enrolledStudents?.length || 0
            );
            const price = Number(course.coursePrice || 0);
            const discount = Number(course.courseDiscount || 0);
            const discountedPrice =
              price - (discount * price) / 100;
            const earnings = Math.floor(
              studentsCount * discountedPrice
            );

            return (
              <div
                key={course._id || index}
                className="border border-gray-200 rounded-md p-4 shadow-sm bg-white"
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={course.courseThumbnail}
                    alt={course.courseTitle}
                    className="w-16 rounded"
                  />
                  <div className="font-medium text-gray-800">
                    {course.courseTitle}
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  Earnings: {currency}
                  {earnings}
                </div>
                <div className="text-sm text-gray-600">
                  Students: {studentsCount}
                </div>
                <div className="text-sm text-gray-600">
                  Published:{" "}
                  {new Date(course.createdAt).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyCourses;


