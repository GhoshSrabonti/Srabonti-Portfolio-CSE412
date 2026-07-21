import useScrollReveal from '../hooks/useScrollReveal';
 
export default function About() {
  const [ref, isVisible] = useScrollReveal();
 
  return (
    <section id="about" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">About Me</h2>
        <div className="glass-card about-card">
          <p>
            I'm a final-year Computer Science &amp; Engineering student at
            East West University, passionate about solving real-world
            problems through software engineering. Over the course of my
            degree I've worked across algorithms, databases, machine
            learning, embedded systems, and full stack web development.
          </p>
          <p>
            My goal is to keep growing as a full stack and data-driven
            engineer \u2014 whether that means shipping production-ready web
            applications, training machine learning models, or exploring
            how AI and IoT can work together to solve everyday problems.
          </p>
        </div>
      </div>
    </section>
  );
}
