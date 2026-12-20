import { useState } from "react";

function Navbar({ currentPage, setCurrentPage, occasion, eventDate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page) {
    setCurrentPage(page);
    setMenuOpen(false);
  }

  const daysLeft = eventDate
  ? Math.max(
      0,
      Math.ceil(
        (new Date(`${eventDate}T00:00:00`) - new Date()) /
          86400000
      )
    )
  : null;

  return (
    <header className="planner-navbar">
      <div className="navbar-countdown">
        <strong>{occasion}</strong>
 
  <span>
    {daysLeft === null
      ? "Set your celebration date"
      : `${daysLeft} days until the event`}
  </span>
</div>

      <button
        type="button"
        className="navbar-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="planner-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav
        id="planner-menu"
        className={`navbar-links ${menuOpen ? "open" : ""}`}
      >
        <button
          type="button"
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={() => navigate("dashboard")}
        >
          Dashboard
        </button>

        <button
          type="button"
          className={currentPage === "gifts" ? "active" : ""}
          onClick={() => navigate("gifts")}
        >
          My Gift Lists
        </button>
      </nav>
    </header>
  );
}

export default Navbar;