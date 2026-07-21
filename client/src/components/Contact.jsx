import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
 
export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
 
    try {
      const res = await fetch('http://localhost:5000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
 
      if (!res.ok) throw new Error('Failed to send');
 
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };
 
  return (
    <section id="contact" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">Get In Touch</h2>
 
        <div className="contact-wrapper">
          <div className="glass-card contact-info">
            <p>Email: your.email@example.com</p>
            <p>
              GitHub:{' '}
              <a href="https://github.com/GhoshSrabonti" target="_blank" rel="noreferrer">
                github.com/GhoshSrabonti
              </a>
            </p>
            <p>
              LinkedIn:{' '}
              <a href="https://www.linkedin.com/in/srabonti-ghosh07" target="_blank" rel="noreferrer">
                linkedin.com/in/srabonti-ghosh07
              </a>
            </p>
          </div>
 
          <form className="glass-card contact-form-card" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn btn-primary">Send Message</button>
 
            {status === 'success' && <p className="form-status success">Message sent!</p>}
            {status === 'error' && <p className="form-status error">Something went wrong.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
