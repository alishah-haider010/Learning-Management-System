import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {
  // Get allCourses from the global context
  const { allCourses } = useContext(AppContext)

  return (
    <div className='py-16 md:px-40 px-8'>
      {/* Section Title */}
      <h2 className='text-3xl font-medium text-gray-800'>
        Learn from the best
      </h2>

      {/* Section Description */}
      <p className='text-sm md:text-base text-gray-500 mt-3'>
        Explore top-rated courses crafted to help you learn, grow, and achieve results. Begin your journey today.
      </p>

      {/* Courses Grid - shows up to 4 courses */}
      <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] px-4 md:px-0 md:my-16 my-10 gap-4'>
        {allCourses.slice(0, 4).map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </div>

      {/* Link to view all courses */}
      <Link
        to={'/course-list'}
        onClick={() => scrollTo(0, 0)} // Scroll to top when clicked
        className='text-gray-500 border border-gray-500/30 px-10 py-3 rounded'
      >
        Show all courses
      </Link>
    </div>
  )
}

export default CoursesSection


