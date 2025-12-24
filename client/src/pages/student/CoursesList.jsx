import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext"; // Access global context
import SearchBar from "../../components/student/SearchBar"; // Search input component
import { useParams } from "react-router-dom"; // For capturing URL params
import CourseCard from "../../components/student/CourseCard"; // Card to display course info
import assets from "../../assets/assets"; // Icons and images
import Footer from "../../components/student/Footer"; // Footer component

const CoursesList = () => {
  // Destructure context variables
  const { navigate, allCourses } = useContext(AppContext);
  
  // Get search input from URL params
  const { input } = useParams();
  
  // Local state to hold filtered courses
  const [filteredCourse, setFilteredCourse] = useState([]);

  // Filter courses whenever `allCourses` or `input` changes
  useEffect(() => {
    if (allCourses && allCourses.length > 0) {
      // Make a copy of all courses
      const tempCourses = allCourses.slice();
      
      // Filter based on `input` if present
      input
        ? setFilteredCourse(
            tempCourses.filter((item) =>
              item.courseTitle?.toLowerCase().includes(input.toLowerCase())
            )
          )
        : setFilteredCourse(tempCourses); // If no input, show all courses
    }
  }, [allCourses, input]);

  return (
    <>
      {/* Main container */}
      <div className="relative md:px-36 px-8 pt-20 text-left">
        
        {/* Header: Title & SearchBar */}
        <div className="flex md:flex-row flex-col gap-6 items-start justify-between w-full">
          <div>
            <h1 className="text-4xl font-semibold text-gray-800">
              Course List
            </h1>
            <p className="text-gray-500">
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => {
                  navigate("/"); // Navigate to home on click
                }}
              >
                Home
              </span>{" "}
              /<span> Course List</span>
            </p>
          </div>

          {/* Search bar component */}
          <SearchBar data={input} />
        </div>

        {/* Display current search input with cross icon */}
        {input && (
          <div
            className="inline-flex items-center gap-4 px-4 py-2 border mt-8 -mb-8 text-gray-600"
          >
            <p>{input}</p>
            <img
              src={assets.cross_icon}
              alt=""
              className="cursor-pointer"
              onClick={() => navigate("/course-list")} // Clear search input
            />
          </div>
        )}

        {/* Courses grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-3 px-2 md:p-0"
        >
          {filteredCourse.map((course, index) => (
            <CourseCard key={index} course={course} /> // Render each course as a card
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer/>
    </>
  );
};

export default CoursesList;

