export default function Footer() {
  return (
    <footer className="footer">
      <p>Designed &amp; Developed by <strong>Srabonti Ghosh</strong></p>
      <div className="footer-socials">
        <a href="https://github.com/GhoshSrabonti" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/srabonti-ghosh07" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Srabonti Ghosh. All rights reserved.
      </p>
    </footer>
  );
}
 