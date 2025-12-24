import React, { useContext } from "react";
import assets from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  // Get currency and calculateRating function from global context
  const { currency, calculateRating } = useContext(AppContext);

  return (
    // Card links to individual course page
    <Link 
      to={'/course/' + course._id} 
      onClick={() => scrollTo(0, 0)} // Scroll to top when clicked
      className="border border-gray-500/30 pb-1 overflow-hidden rounded-lg"
    >
      {/* Course Thumbnail */}
      <img className="w-full" src={course.courseThumbnail} alt="Thumbnail" />
      
      <div className="p-5 text-left">
        {/* Course Title */}
        <h3 className="text-base font-semibold">{course.courseTitle}</h3>

        {/* Educator Name */}
        <p className="text-gray-500">{course.educator?.name}</p>
        
        {/* Rating Section */}
        <div className="flex items-center space-x-2">
          {/* Calculated Rating */}
          <p>{calculateRating(course)}</p>
          
          {/* Star Icons for Rating */}
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <img 
                key={i} 
                src={i < Math.floor(calculateRating(course)) ? assets.star : assets.star_blank} 
                className="w-3.5 h-3.5"
              />
            ))}
          </div>

          {/* Number of Ratings */}
          <p className="text-gray-500">{course?.courseRatings?.length}</p>
        </div>

        {/* Course Price after Discount */}
        <p className="text-base font-semibold text-gray-800">
          {currency}
          {(
            course.coursePrice - 
            (course.discount * course.coursePrice) / 100
          ).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;

