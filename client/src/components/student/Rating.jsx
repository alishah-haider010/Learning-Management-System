import React, { useEffect, useState } from 'react';

// Rating component that allows users to view and set a star rating
const Rating = ({ initialRating, onRate }) => {
  const [rating, setRating] = useState(initialRating || 0); 
  // State to store the current rating, initialized with `initialRating` if provided

  // Function to handle when a star is clicked
  const handleRating = (value) => {
    setRating(value); // Update the rating state
    if (onRate) onRate(value); // Call the callback function if provided
  };

  // Update the rating state if `initialRating` changes from the parent
  useEffect(() => {
    if (initialRating) {
      setRating(initialRating);
    }
  }, [initialRating]);

  return (
    <div>
      {/* Render 5 stars */}
      {Array.from({ length: 5 }, (_, index) => {
        const starValue = index + 1; // Star value is 1-based

        return (
          <span
            key={index}
            className={`text-xl sm:text-2xl cursor-pointer transition-colors
              ${starValue <= rating ? 'text-yellow-500' : 'text-gray-400'}`}
            onClick={() => handleRating(starValue)} // Set rating on click
          >
            &#9733; {/* Unicode star character */}
          </span>
        );
      })}
    </div>
  );
};

export default Rating;

