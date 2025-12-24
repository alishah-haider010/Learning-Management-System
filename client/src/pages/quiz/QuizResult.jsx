// React Router hooks to access navigation and location state
import { useLocation, useNavigate } from "react-router-dom";

export default function QuizResult() {
  // Get data passed via navigation state (score, total questions, courseId)
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    // Main container: center content both vertically & horizontally with gradient background
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-4">
      
      {/* Result card */}
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center animate-fade-in">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">🎉 Quiz Result</h1>

        {/* Score display */}
        <p className="text-lg text-gray-700 mb-6">
          You scored{" "}
          <span className="font-semibold text-indigo-600">{state.score}</span> out of{" "}
          <span className="font-semibold text-indigo-600">{state.total}</span>
        </p>

        {/* Button to navigate back to the course page */}
        <button
          onClick={() => navigate(`/course/${state.courseId}`)}
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold rounded-full shadow-md hover:scale-105 transition-transform duration-300"
        >
          Back to Course
        </button>
      </div>
    </div>
  );
}

