// Import required React hooks and functions
import React, { createContext, useEffect, useState } from "react";

// Import dummy course data
import { dummyCourses } from "../assets/assets";

// Import navigation hook
import { useNavigate } from "react-router-dom";

// Import library to convert time into readable format
import humanizeDuration from "humanize-duration";

// Create global context
export const AppContext = createContext();

// Context Provider component
export const AppContextProvider = (props) => {

  // Get currency value from environment variables
  const currency = import.meta.env.VITE_CURRENCY;

  // Navigation function
  const navigate = useNavigate();

  // State to store all courses
  const [allCourses, setAllCourses] = useState([""]);

  // State to check if user is an educator
  const [isEducator, setIsEducator] = useState([true]);

  // State to store enrolled courses of user
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  /* Fetch all available courses */
  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };

  /* Calculate average rating of a course */
  const calculateRating = (course) => {
    // Return 0 if no ratings are available
    if (!course || !course.courseRatings || course.courseRatings.length === 0) {
      return 0;
    }

    let totalRating = 0;

    // Add all ratings
    course.courseRatings.forEach((rating) => {
      totalRating += rating.rating;
    });

    // Return average rating
    return totalRating / course.courseRatings.length;
  };

  /* Calculate total time of a single chapter */
  const calculateChapterTime = (chapter) => {
    let time = 0;

    // Add duration of each lecture
    chapter.chapterContent.map(
      (lecture) => (time += lecture.lectureDuration)
    );

    // Convert minutes to readable format (hours & minutes)
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  /* Calculate total duration of a course */
  const calculateCourseDuration = (course) => {
    let time = 0;

    // Loop through chapters and lectures
    course.courseContent.map((chapter) =>
      chapter.chapterContent.map(
        (lecture) => (time += lecture.lectureDuration)
      )
    );

    // Convert total time to readable format
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  /* Calculate total number of lectures in a course */
  const calculateNoOfLectures = (course) => {
    let totalLectures = 0;

    course.courseContent.forEach((chapter) => {
      if (Array.isArray(chapter.chapterContent)) {
        totalLectures += chapter.chapterContent.length || 0;
      }
    });

    return totalLectures;
  };

  /* Fetch courses in which user is enrolled */
  const fetchUserEnrolledCourses = async () => {
    setEnrolledCourses(dummyCourses);
  };

  // Load courses when app starts
  useEffect(() => {
    fetchAllCourses();
    fetchUserEnrolledCourses();
  }, []);

  // Values shared across the app
  const value = {
    currency,
    allCourses,
    navigate,
    calculateRating,
    isEducator,
    setIsEducator,
    calculateChapterTime,
    calculateCourseDuration,
    calculateNoOfLectures,
    enrolledCourses,
    fetchUserEnrolledCourses,
  };

  return (
    // Provide global state to all children components
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};


