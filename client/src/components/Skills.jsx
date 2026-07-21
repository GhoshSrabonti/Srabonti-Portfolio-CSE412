import useScrollReveal from '../hooks/useScrollReveal';
 
const skillGroups = [
  { category: 'Languages', skills: ['C', 'Java', 'Python', 'SQL', 'JavaScript'] },
  { category: 'Frontend', skills: ['HTML', 'CSS', 'React'] },
  { category: 'Backend', skills: ['Node.js', 'Express.js'] },
  { category: 'Database', skills: ['Oracle SQL', 'MySQL'] },
  { category: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
];
 
export default function Skills() {
  const [ref, isVisible] = useScrollReveal();
 
  return (
    <section id="skills" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.category} className="glass-card skill-card">
              <h3>{group.category}</h3>
              <div className="skill-badges">
                {group.skills.map((skill) => (
                  <span key={skill} className="badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
