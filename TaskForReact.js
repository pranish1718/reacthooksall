import React, { useState } from "react";
import { CiStar } from "react-icons/ci"; // Empty star
import { FaStar } from "react-icons/fa"; // Filled star

function TaskForReact() {
  const ratingNumber = [1, 2, 3, 4, 5];
  const [selectedRating, setSelectedRating] = useState(0); // Final chosen rating
  const [hoverRating, setHoverRating] = useState(0); // Hover effect

  // Handle star click
  const handleRating = (num) => {
    setSelectedRating(num);
    console.log("Selected Rating:", num);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      {ratingNumber.map((num) => (
        <button
          // key={num}
          onClick={() => handleRating(num)}
          onMouseEnter={() => setHoverRating(num)}
          onMouseLeave={() => setHoverRating(0)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "35px",
           
          }}
        >
          {/* Show gold star if hovered or selected */}
          {num <= (hoverRating || selectedRating) ? (
            <FaStar color="gold" />
          ) : (
            <CiStar />
          )}
        </button>
      ))}
      <h2 style={{ marginTop: "20px" }}>
        Rating: {selectedRating > 0 ? `${selectedRating} ⭐` : "Not Rated"}
      </h2>
    </div>
  );
}
export default TaskForReact
