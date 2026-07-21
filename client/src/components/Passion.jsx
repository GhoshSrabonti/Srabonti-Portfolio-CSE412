import useScrollReveal from '../hooks/useScrollReveal';
 
const passions = [
  { title: 'Software Engineering', icon: '\ud83d\udee0\ufe0f' },
  { title: 'Machine Learning', icon: '\ud83e\udd16' },
  { title: 'Data Science', icon: '\ud83d\udcca' },
  { title: 'Cybersecurity', icon: '\ud83d\udd12' },
  { title: 'Internet of Things', icon: '\ud83c\udf10' },
  { title: 'Full Stack Development', icon: '\ud83d\udcbb' },
];
 
export default function Passion() {
  const [ref, isVisible] = useScrollReveal();
 
  return (
    <section id="passion" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">What I'm Passionate About</h2>
        <div className="passion-grid">
          {passions.map((item) => (
            <div key={item.title} className="glass-card passion-card">
              <span className="passion-icon">{item.icon}</span>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
