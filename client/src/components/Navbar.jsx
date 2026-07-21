import { useState, useEffect } from 'react';
 
const navLinks = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'];
 
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
 
  const scrollToSection = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };
 
  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-logo">Srabonti Ghosh</div>
 
      <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <button key={link} onClick={() => scrollToSection(link)} className="nav-link">
            {link}
          </button>
        ))}
      </div>
 
      <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '\u2715' : '\u2630'}
      </button>
    </nav>
  );
}
