import React, { useState } from "react";

function Navbar({ setCategory }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    setIsOpen(false); // menu close பண்ணும் after click
  };

  return (
    <nav className="navbar">
      <h1>📰 News Apps</h1>

      {/* Hamburger icon */}
      <span className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </span>

      <ul className={isOpen ? "active" : ""}>
        <li onClick={() => handleCategoryClick("technology")}>Technology</li>
        <li onClick={() => handleCategoryClick("sports")}>Sports</li>
        <li onClick={() => handleCategoryClick("business")}>Business</li>
        <li onClick={() => handleCategoryClick("health")}>Health</li>
        <li onClick={() => handleCategoryClick("entertainment")}>
          Entertainment
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
