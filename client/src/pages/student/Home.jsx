import React from 'react'
// Importing all sections/components that make up the home page
import Hero from '../../components/student/Hero' // Main hero/banner section
import Companies from '../../components/student/Companies' // Logos or companies that trust the platform
import CoursesSection from '../../components/student/CoursesSection' // Featured courses section
import TestimonialSection from '../../components/student/TestimonialSection' // Student testimonials
import CalltoAction from '../../components/student/CalltoAction' // CTA section to encourage sign-ups/enrollments
import Footer from '../../components/student/Footer' // Footer section

const Home = () => {
  return (
    <div className='flex flex-col items-center space-y-7 text-center'>
      {/* Hero section at the top of the page */}
      <Hero />

      {/* Display trusted companies or partners */}
      <Companies />

      {/* Section highlighting featured courses */}
      <CoursesSection/>

      {/* Section for student testimonials or reviews */}
      <TestimonialSection/>

      {/* Call-to-action section for enrollment or engagement */}
      <CalltoAction/>

      {/* Footer of the website */}
      <Footer/>
    </div>
  )
}

export default Home

