import { useState, useEffect } from 'react';
 
const roles = ['Software Engineer', 'Data Science Enthusiast', 'Full Stack Developer'];
 
export default function Hero() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
 
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = deleting ? 40 : 90;
 
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        setText(currentRole.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
        }
      }
    }, speed);
 
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);
 
  return (
    <section id="home" className="hero">
      <div className="hero-content fade-in">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Srabonti Ghosh</h1>
        <h2 className="hero-role">
          <span className="gradient-text">{text}</span>
          <span className="cursor">|</span>
        </h2>
        <p className="hero-desc">
          BSc in Computer Science &amp; Engineering, East West University.
          Passionate about building full stack products and solving
          real-world problems with data and AI.
        </p>
 
        <div className="hero-buttons">
          <a href="/resume.pdf" download className="btn btn-primary">Download Resume</a>
          <a href="#projects" className="btn btn-outline">View Projects</a>
        </div>
 
        <div className="hero-socials">
          <a href="https://github.com/GhoshSrabonti" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/srabonti-ghosh07" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:your.email@example.com">Email</a>
        </div>
      </div>
 
      <div className="hero-image">
        <div className="hero-image-glow"></div>
        <img src="/profile-placeholder.jpg" alt="Srabonti Ghosh" />
      </div>
    </section>
  );
}
