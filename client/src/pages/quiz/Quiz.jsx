// React Router hooks for reading URL parameters and navigation
import { useSearchParams, useNavigate } from "react-router-dom";
// React hook for managing component state
import { useState } from "react";
// Import quiz data mapped by course IDs
import courseQuizzes from "../../data/courseQuizzes";

export default function Quiz() {
  // Get URL query parameters
  const [params] = useSearchParams();
  // Extract the courseId from URL
  const courseId = params.get("courseId");

  // Get questions for this course from the imported quiz data
  const questions = courseQuizzes[courseId] || [];

  // State for the current question index
  const [current, setCurrent] = useState(0);
  // State for the currently selected option
  const [selected, setSelected] = useState(null);
  // State for the quiz score
  const [score, setScore] = useState(0);

  // React Router hook for programmatic navigation
  const navigate = useNavigate();

  // Handle case where no quiz exists for this course
  if (questions.length === 0) {
    return (
      <p className="text-center mt-10 text-lg text-gray-700">
        No quiz available for this course.
      </p>
    );
  }

  // Function to compare selected answer with correct answer (case-insensitive)
  const checkAnswer = (selectedOption, correctAnswer) => {
    return (
      selectedOption?.trim().toLowerCase() ===
      correctAnswer?.trim().toLowerCase()
    );
  };

  // Function to handle "Next" or "End" button click
  const handleNext = () => {
    let updatedScore = score;

    // Check if the selected answer is correct
    if (checkAnswer(selected, questions[current].answer)) {
      updatedScore = updatedScore + 1;
    }

    if (current + 1 < questions.length) {
      // Move to next question
      setScore(updatedScore);
      setCurrent(current + 1);
      setSelected(null); // reset selection for next question
    } else {
      // Quiz is finished → navigate to result page with score, total, and courseId
      navigate("/quiz/result", {
        state: { score: updatedScore, total: questions.length, courseId },
      });
    }
  };

  return (
    // Main container: center the quiz card vertically & horizontally
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-purple-200 to-blue-200 p-4">
      <div className="w-full max-w-xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 animate-fade-in">
        {/* Display current question */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {questions[current].question}
        </h2>

        {/* Display all options for the current question */}
        <div className="space-y-4">
          {questions[current].options.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelected(opt)} // set selected option on click
              className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 ease-in-out
                ${
                  selected === opt
                    ? "bg-gradient-to-r from-blue-400 to-indigo-500 text-white border-transparent scale-105 shadow-lg"
                    : "bg-white hover:bg-gradient-to-r hover:from-pink-200 hover:to-purple-300 hover:text-gray-800 border-gray-300"
                }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* "Next" or "End" button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleNext} // handle advancing the quiz
            disabled={!selected} // disable if no option is selected
            className={`px-6 py-3 font-semibold rounded-full shadow-md transition-transform duration-300
              ${
                selected
                  ? "bg-gradient-to-r from-indigo-500 to-blue-600 text-white hover:scale-105 hover:shadow-xl"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
          >
            {current + 1 < questions.length ? "Next" : "End"} {/* Conditional label */}
          </button>
        </div>
      </div>
    </div>
  );
}
