import useScrollReveal from '../hooks/useScrollReveal';
 
export default function Education() {
  const [ref, isVisible] = useScrollReveal();
 
  return (
    <section id="education" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">Education</h2>
        <div className="glass-card education-card">
          <h3>East West University</h3>
          <p className="education-degree">BSc in Computer Science &amp; Engineering</p>
          <p className="education-meta">10th Semester</p>
        </div>
      </div>
    </section>
  );
}
