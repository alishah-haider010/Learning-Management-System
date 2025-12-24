// Import React hooks
import React, { useEffect, useState } from 'react';

// Import assets (icons, images)
import assets from '../../assets/assets';

// Import dummy enrolled students data
import { dummyStudentEnrolled } from '../../assets/assets';

// Loading component
import Loading from '../../components/student/Loading';

const StudentsEnrolled = () => {
  // State to store enrolled students data
  const [enrolledStudents, setEnrolledStudents] = useState(null);

  // Load enrolled students data when component mounts
  useEffect(() => {
    setEnrolledStudents(dummyStudentEnrolled);
  }, []);

  // Show loader while data is loading
  if (!enrolledStudents) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen flex flex-col md:p-8 p-4 pt-8">
      <h2 className="pb-4 text-lg font-medium">Students Enrolled</h2>

      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-md bg-white border border-gray-200">
        <table className="min-w-max w-full table-auto">
          <thead className="text-gray-900 border-b border-gray-200 text-sm text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-center">#</th>
              <th className="px-4 py-3 font-semibold">Student Name</th>
              <th className="px-4 py-3 font-semibold">Course Title</th>
              <th className="px-4 py-3 font-semibold text-center">Date</th>
            </tr>
          </thead>

          <tbody className="text-sm text-gray-500">
            {enrolledStudents.map((item, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="px-4 py-3 text-center">{index + 1}</td>

                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={assets.patients_icon}
                    alt={item.student.name}
                    className="w-9 h-9 rounded-full"
                  />
                  <span className="truncate">{item.student.name}</span>
                </td>

                <td className="px-4 py-3">{item.courseTitle}</td>

                <td className="px-4 py-3 text-center">
                  {new Date(item.purchaseDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden space-y-4">
        {enrolledStudents.map((item, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-md p-4 shadow-sm bg-white"
          >
            <div className="text-sm text-gray-500 mb-1">#{index + 1}</div>

            <div className="flex items-center gap-3 mb-2">
              <img
                src={assets.patients_icon}
                alt={item.student.name}
                className="w-9 h-9 rounded-full"
              />
              <div className="font-medium text-gray-800">
                {item.student.name}
              </div>
            </div>

            <div className="text-sm text-gray-600">
              Course: {item.courseTitle}
            </div>

            <div className="text-sm text-gray-600">
              Date: {new Date(item.purchaseDate).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentsEnrolled;

