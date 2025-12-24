// Import React
import React from "react";

// Import routing utilities from react-router-dom
import { Route, Routes, useMatch } from "react-router-dom";

// Student pages
import Home from "./pages/student/Home";
import CoursesList from "./pages/student/CoursesList";
import CourseDetails from "./pages/student/CourseDetails";
import MyEnrollments from "./pages/student/MyEnrollments";
import Player from "./pages/student/Player";

// Common / student components
import Loading from "./components/student/Loading";
import Navbar from "./components/student/Navbar";


// Educator pages
import Educator from "./pages/educator/Educator";
import Dashboard from "./pages/educator/Dashboard";
import AddCourse from "./pages/educator/AddCourse";
import MyCourses from "./pages/educator/MyCourses";
import StudentsEnrolled from "./pages/educator/StudentsEnrolled";

// Quiz pages
import Quiz from "./pages/quiz/Quiz";
import QuizResult from "./pages/quiz/QuizResult";

// Import Quill editor styles
import "quill/dist/quill.snow.css";

// Main App component
const App = () => {
  // Check if current route is an educator route
  const isEducatorRoute = useMatch("/educator/*");

  return (
    // Main container with default text color and full screen height
    <div className="text-default min-h-screen bg-white">
      
      {/* Show Navbar only for student routes */}
      {!isEducatorRoute && <Navbar />}

      {/* Application routes */}
      <Routes>
        {/* Student routes */}
        <Route path="/" element={<Home />} />
        <Route path="/course-list" element={<CoursesList />} />
        <Route path="/course-list/:input" element={<CoursesList />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
        <Route path="/player/:courseId" element={<Player />} />
        <Route path="/loading/:path" element={<Loading />} />

        {/* Educator routes with nested routing */}
        <Route path="/educator" element={<Educator />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="student-enrolled" element={<StudentsEnrolled />} />
        </Route>

        {/* Quiz routes */}
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/quiz/result" element={<QuizResult />} />
      </Routes>
    </div>
  );
};

// Export App component
export default App;