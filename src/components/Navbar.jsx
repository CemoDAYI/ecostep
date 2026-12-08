import { useState } from "react";

// The links in the menu: "id" is the page name, "label" is the text we show
const LINKS = [
  { id: "home", label: "Home" },
  { id: "calculator", label: "Calculator" },
  { id: "community", label: "Community" },
  { id: "tips", label: "Tips & Challenges" },
  { id: "about", label: "About" },
];

export default function Navbar({ page, onNavigate }) {
  // On small screens the menu is hidden until the user opens it
  const [menuOpen, setMenuOpen] = useState(false);

  function goTo(id) {
    onNavigate(id);
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <button className="logo" onClick={() => goTo("home")}>
        <span aria-hidden="true">🌱</span> EcoStep
      </button>

      <button
        className="menu-button"
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
        <span className="visually-hidden">Menu</span>
      </button>

      <nav id="main-menu" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main">
        {LINKS.map((link) => (
          <button
            key={link.id}
            className={page === link.id ? "nav-link active" : "nav-link"}
            aria-current={page === link.id ? "page" : undefined}
            onClick={() => goTo(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
