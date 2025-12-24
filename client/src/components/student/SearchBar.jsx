import React, { useState } from "react";
import assets from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ data }) => {
  const navigate = useNavigate(); // Hook to programmatically navigate to a different route
  const [input, setInput] = useState(data ? data : ""); // State to store the search input, initialized with passed data if any

  // Function to handle form submission
  const onSearchHandler = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    navigate("/course-list/" + input); // Navigate to the filtered course list route based on input
  };

  return (
    <form
      onSubmit={onSearchHandler} // Call the search handler on submit
      className="max-w-xl w-full md:h-14 h-12 flex items-center bg-white border
     border-gray-500/20 rounded"
    >
      {/* Search icon */}
      <img
        src={assets.search_icon}
        alt="search_icon"
        className="md:w-auto w-10 px-3"
      />

      {/* Text input for search */}
      <input
        onChange={(e) => setInput(e.target.value)} // Update state on input change
        value={input} // Controlled input value
        type="text"
        placeholder="Search for courses"
        className="w-full h-full outline-none text-gray-500/80"
      />

      {/* Submit button */}
      <button
        type="submit"
        className="bg-blue-600 rounded text-white px-4 py-2 md:px-10 md:py-3 mx-1"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;


