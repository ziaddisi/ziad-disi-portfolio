
import { useState } from 'react';
import './Navbar.css';

function Navbar({ language, theme, onToggleLanguage, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isArabic = language === 'ar';

  const navLinks = [
    { id: 'home', en: 'Home', ar: 'الرئيسية' },
    { id: 'about', en: 'About', ar: 'من أنا' },
    { id: 'skills', en: 'Skills', ar: 'المهارات' },
    { id: 'projects', en: 'Projects', ar: 'المشاريع' },
    { id: 'experience', en: 'Experience', ar: 'الخبرات' },
    { id: 'education', en: 'Education', ar: 'التعليم' },
    { id: 'contact', en: 'Contact', ar: 'تواصل معي' },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          Ziad<span>.</span>
        </a>

        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={closeMenu}
            >
              {isArabic ? link.ar : link.en}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">

          <button
            className="navbar-action-btn"
            onClick={onToggleLanguage}
            type="button"
            aria-label="Toggle language"
          >
            {isArabic ? 'EN' : 'AR'}
          </button>

          <button
            className="navbar-action-btn"
            onClick={onToggleTheme}
            type="button"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
