// React hooks and routing utilities
import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Context and utilities
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";
import assets from "../../assets/assets";
import humanizeDuration from "humanize-duration";
import Footer from "../../components/student/Footer";
import YouTube from "react-youtube";

const CourseDetails = () => {
  // Get course ID from URL
  const { id } = useParams();
  const navigate = useNavigate();

  // Local state
  const [courseData, setCourseData] = useState(null); // Store selected course
  const [openSection, setOpenSection] = useState({}); // Track which chapters are open
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false); // Track enrollment status
  const [playerData, setPlayerData] = useState(null); // Store YouTube video info for preview

  // App context for global data & utilities
  const {
    allCourses,
    calculateRating,
    calculateChapterTime,
    calculateCourseDuration,
    calculateNoOfLectures,
    currency,
  } = useContext(AppContext);

  // Fetch course data based on ID
  const fetchCourseData = () => {
    if (!Array.isArray(allCourses) || allCourses.length === 0) return;
    const findCourse = allCourses.find((course) => course._id === id);
    setCourseData(findCourse || null);
  };

  // Fetch course whenever allCourses or id changes
  useEffect(() => {
    fetchCourseData();
  }, [allCourses, id]);

  // Update enrollment status when courseData changes
  useEffect(() => {
    setIsAlreadyEnrolled(Boolean(courseData?.isEnrolled));
  }, [courseData]);

  // Toggle open/close for a chapter
  const toggleSection = (index) => {
    setOpenSection((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Show loader if course data is not yet loaded
  if (!courseData) {
    return <Loading />;
  }

  return (
    <>
      <div className="relative text-left md:px-36 px-4 md:py-20 py-10">
        
        {/* Background gradient */}
        <div className="absolute top-0 left-0 w-full h-section-height bg-gradient-to-b from-cyan-100/70" />

        {/* Main content layout */}
        <div className="relative flex flex-col md:flex-row gap-6 md:gap-10 items-start justify-between">
          
          {/* Left column: course info */}
          <div className="w-full md:max-w-xl z-10 text-gray-500 space-y-6">
            
            {/* Course title */}
            <h1 className="md:text-course-details-heading-large text-course-details-heading-small font-semibold text-gray-800">
              {courseData.courseTitle}
            </h1>

            {/* Short description */}
            <p
              className="text-sm md:text-base leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: (courseData.courseDescription || "").slice(0, 200),
              }}
            />

            {/* Ratings & students */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <p>{Number(calculateRating(courseData) || 0).toFixed(1)}</p>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={
                      i < Math.floor(Number(calculateRating(courseData) || 0))
                        ? assets.star
                        : assets.star_blank
                    }
                    className="w-3.5 h-3.5"
                    alt="rating star"
                  />
                ))}
              </div>
              <p className="text-blue-600">
                ({courseData?.courseRatings?.length || 0}
                {(courseData?.courseRatings?.length || 0) > 1 ? " ratings" : " rating"})
              </p>
              <p>
                {courseData?.enrolledStudents?.length || 0}
                {(courseData?.enrolledStudents?.length || 0) > 1 ? " students" : " student"}
              </p>
            </div>

            <p className="text-sm">
              Course By <span className="text-blue-600 underline">Larnexio</span>
            </p>

            {/* Course structure */}
            <div className="pt-6 text-gray-800">
              <h2 className="text-lg md:text-xl font-semibold">Course Structure</h2>
              <div className="pt-4 space-y-3">
                {(courseData.courseContent || []).map((chapter, index) => (
                  <div key={index} className="border border-gray-300 bg-white rounded">
                    
                    {/* Chapter header */}
                    <div
                      className="flex items-center justify-between px-4 py-3 cursor-pointer select-none"
                      onClick={() => toggleSection(index)}
                    >
                      <div className="flex items-center gap-2">
                        <img
                          className={`transform transition-transform ${openSection[index] ? "rotate-180" : ""}`}
                          src={assets.down_arrow_icon}
                          alt="toggle chapter"
                        />
                        <p className="font-medium text-sm md:text-base">{chapter.chapterTitle}</p>
                      </div>
                      <p className="text-sm md:text-default">
                        {(chapter.chapterContent?.length || 0)} lectures - {calculateChapterTime(chapter)}
                      </p>
                    </div>

                    {/* Lecture list */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${openSection[index] ? "max-h-96" : "max-h-0"}`}
                    >
                      <ul className="list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300 space-y-2">
                        {(chapter.chapterContent || []).map((lecture, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <img src={assets.play_icon} alt="play icon" className="w-14 h-4 mt-1" />
                            <div className="flex items-center justify-between w-full text-gray-800 text-xs md:text-default">
                              <p>{lecture.lectureTitle}</p>
                              <div className="flex gap-2">
                                {lecture.isPreviewFree && (
                                  <p
                                    onClick={() =>
                                      setPlayerData({
                                        videoId: String(lecture.lectureUrl || "").split("/").pop(),
                                      })
                                    }
                                    className="text-blue-500 cursor-pointer"
                                  >
                                    Preview
                                  </p>
                                )}
                                <p>
                                  {humanizeDuration((lecture.lectureDuration || 0) * 60 * 1000, {
                                    units: ["h", "m"],
                                  })}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full course description */}
            <div className="pt-10 text-sm md:text-default">
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">Course Description</h3>
              <p
                className="pt-3 leading-relaxed rich-text"
                dangerouslySetInnerHTML={{ __html: courseData.courseDescription || "" }}
              />
            </div>
          </div>

          {/* Right column: course card / preview */}
          <div className="w-full md:max-w-course-card mx-auto md:mx-0 z-10 shadow-custom-card rounded-lg overflow-hidden bg-white">
            
            {/* YouTube player or thumbnail */}
            {playerData ? (
              <YouTube
                videoId={playerData.videoId}
                opts={{ playerVars: { autoplay: 1 } }}
                iframeClassName="w-full aspect-video"
              />
            ) : (
              <img src={courseData.courseThumbnail} alt="course thumbnail" className="w-full" />
            )}

            <div className="p-4 md:p-5 space-y-6">
              
              {/* Offer / countdown */}
              <div className="flex items-center gap-2">
                <img className="w-4" src={assets.time_left_clock_icon} alt="time left clock icon" />
                <p className="text-red-500">
                  <span className="font-medium">5 days</span> left at this price!
                </p>
              </div>

              {/* Pricing */}
              <div className="flex flex-wrap gap-3 items-center">
                <p className="text-gray-800 md:text-4xl text-2xl font-semibold">
                  {currency}
                  {(
                    (courseData.coursePrice || 0) - ((courseData.coursePrice || 0) * (courseData.discount || 0)) / 100
                  ).toFixed(2)}
                </p>
                <p className="md:text-lg text-gray-500 line-through">
                  {currency}
                  {courseData.coursePrice}
                </p>
                <p className="md:text-lg text-gray-500">{courseData.discount}% off</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 text-sm md:text-default text-gray-500">
                <div className="flex items-center gap-1">
                  <img src={assets.star} alt="star icon" />
                  <p>{Number(calculateRating(courseData) || 0).toFixed(1)}</p>
                </div>
                <div className="h-4 w-px bg-gray-500/40" />
                <div className="flex items-center gap-1">
                  <img src={assets.time_clock_icon} alt="clock icon" />
                  <p>{calculateCourseDuration(courseData)}</p>
                </div>
                <div className="h-4 w-px bg-gray-500/40" />
                <div className="flex items-center gap-1">
                  <img src={assets.lesson_icon} alt="lesson icon" />
                  <p>{calculateNoOfLectures(courseData)} lessons</p>
                </div>
              </div>

              {/* Enroll button */}
              <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
                {isAlreadyEnrolled ? "Already Enrolled" : "Enroll Now"}
              </button>

              {/* Course features */}
              <div>
                <p className="md:text-xl text-lg font-medium text-gray-800">What's in this course</p>
                <ul className="ml-4 pt-2 text-sm md:text-default list-disc text-gray-500 space-y-1">
                  <li>Lifetime access with free updates.</li>
                  <li>Step-by-step, hands-on project guidance.</li>
                  <li>Downloadable resources and source code</li>
                  <li>Quizzes to test your knowledge</li>
                  <li>Certificate of completion</li>
                </ul>
              </div>

              {/* Navigate to course quiz */}
              <button
                onClick={() => navigate(`/quiz?courseId=${courseData._id}`)}
                className="w-full py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-transform transform hover:-translate-y-0.5 shadow-md"
              >
                🎯 Take Course Quiz
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CourseDetails;
