import React from "react";
import "./Header.css";

/**
 * Header with a "View Menu" button.
 * We don't navigate anywhere. We simply call onViewMenu()
 * that the Home page passes in, which resets the filter to "All"
 * and scrolls down to the menu section.
 */
const Header = ({ onViewMenu }) => {
  const handleClick = () => {
    if (typeof onViewMenu === "function") onViewMenu();
  };

  return (
    <div className="header">
      <div className="header-contents">
        <h2>Experience Authentic Matki Chai & More</h2>
        <p>
          Dive into our vibrant menu featuring signature matki chai, delectable
          snacks, cool shakes, street-style momos, and much more. Every item is
          prepared with care, high-quality ingredients, and a touch of tradition
          to ensure a memorable taste experience at Matki Chai Wala.
        </p>
        <button onClick={handleClick} className="btn">
          View Menu
        </button>
      </div>
    </div>
  );
};

export default Header;
