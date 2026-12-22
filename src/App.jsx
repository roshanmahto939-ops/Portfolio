import React, { useState, useEffect } from 'react';

const CONFIG = {
  devName: '[ROSHAN KUMAR]',
  role: 'Full-Stack Web Developer',
  tagline: 'Clean code, modern architecture, aur fast web applications banata hoon jo real-world problems solve karein.',
  stats: [
    { label: 'Projects Completed', value: '5+', icon: 'fa-solid fa-code' },
    { label: 'Years Experience', value: '1+', icon: 'fa-solid fa-laptop-code' },
    { label: 'GitHub Commits', value: '10+', icon: 'fa-brands fa-github' },
    { label: 'Happy Clients', value: '5+', icon: 'fa-solid fa-face-smile' },
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Dashboard',
      description: 'Real-time sales analytics, inventory tracking, aur order management ke liye ek responsive admin panel.',
      tech: ['React', 'Node.js', 'MongoDB'],
      icon: 'fa-solid fa-chart-pie',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 2,
      title: 'DevConnect Social App',
      description: 'Developers ke liye real-time chat, code snippet sharing, aur collaboration platform.',
      tech: ['Next.js', 'Firebase', 'Tailwind'],
      icon: 'fa-solid fa-comments',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 3,
      title: 'AI Task Manager',
      description: 'Smart priority sorting, deadline reminders, aur dark mode support ke saath productivity web app.',
      tech: ['React', 'Express', 'PostgreSQL'],
      icon: 'fa-solid fa-list-check',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
  ],
  socials: [
    { name: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/roshanmahto939-ops' },
    { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/roshan-kumar-91b404392/' },
    { name: 'X / Twitter', icon: 'fa-brands fa-x-twitter', url: 'https://x.com/waqt_hai17835' },
    { name: 'Instagram', icon: 'fa-brands fa-instagram', url: 'https://www.instagram.com/choudhary_______99/' },
    { name: 'Email', icon: 'fa-solid fa-envelope', url: 'roshanmahto939@gmail.com' },
  ],
};

const styles = `
  :root {
    --bg-primary: #0a0a0a;
    --bg-secondary: #141414;
    --bg-card: #1c1c1e;
    --bg-glass: rgba(15, 15, 15, 0.72);
    --text-primary: #ffffff;
    --text-secondary: #a1a1aa;
    --accent: #FF0000;
    --accent-hover: #cc0000;
    --accent-glow: rgba(255, 0, 0, 0.35);
    --border-color: rgba(255, 255, 255, 0.1);
    --radius: 14px;
    --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background-color: var(--bg-primary);
    color: var(--text-primary);
    line-height: 1.6;
    overflow-x: hidden;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  /* Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: var(--bg-primary);
  }
  ::-webkit-scrollbar-thumb {
    background: #333;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--accent);
  }

  /* Navbar */
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: var(--bg-glass);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border-color);
  }

  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 1.35rem;
    font-weight: 800;
    letter-spacing: -0.5px;
    text-transform: uppercase;
  }

  .nav-logo i {
    color: var(--accent);
    font-size: 1.4rem;
  }

  .nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
    align-items: center;
  }

  .nav-links a {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--text-secondary);
    transition: var(--transition);
    position: relative;
  }

  .nav-links a:hover,
  .nav-links a:focus-visible {
    color: var(--text-primary);
  }

  .nav-links a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -4px;
    width: 0;
    height: 2px;
    background: var(--accent);
    transition: var(--transition);
  }

  .nav-links a:hover::after {
    width: 100%;
  }

  .hamburger {
    display: none;
    background: none;
    border: none;
    color: var(--text-primary);
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.25rem;
  }

  /* Hero Section */
  .hero {
    min-height: 90vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 6rem 1.5rem 3rem;
    position: relative;
    background:
      radial-gradient(circle at 50% 25%, rgba(255, 0, 0, 0.16), transparent 55%),
      linear-gradient(180deg, #0a0a0a 0%, #111111 100%);
  }

  .hero-content {
    max-width: 820px;
    z-index: 1;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(255, 0, 0, 0.12);
    border: 1px solid rgba(255, 0, 0, 0.35);
    color: #ff6b6b;
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .hero h1 {
    font-size: clamp(2.5rem, 6vw, 4.75rem);
    font-weight: 900;
    line-height: 1.08;
    margin-bottom: 1.25rem;
    letter-spacing: -1.5px;
  }

  .hero h1 span {
    color: var(--accent);
    text-shadow: 0 0 28px var(--accent-glow);
  }

  .hero p {
    font-size: clamp(1rem, 2.2vw, 1.25rem);
    color: var(--text-secondary);
    max-width: 640px;
    margin: 0 auto 2.5rem;
  }

  .hero-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.9rem 1.8rem;
    border-radius: 10px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    border: none;
    transition: var(--transition);
  }

  .btn-primary {
    background: var(--accent);
    color: var(--text-primary);
    box-shadow: 0 8px 24px var(--accent-glow);
  }

  .btn-primary:hover {
    background: var(--accent-hover);
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 12px 30px rgba(255, 0, 0, 0.5);
  }

  .btn-secondary {
    background: rgba(255, 255, 255, 0.06);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.14);
    transform: translateY(-3px) scale(1.03);
    border-color: rgba(255, 255, 255, 0.3);
  }

  /* Sections */
  section {
    padding: 5rem 1.5rem;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-header {
    text-align: center;
    margin-bottom: 3.5rem;
  }

  .section-header h2 {
    font-size: clamp(2rem, 4vw, 2.75rem);
    font-weight: 800;
    margin-bottom: 0.75rem;
  }

  .section-header h2 span {
    color: var(--accent);
  }

  .section-header p {
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto;
  }

  /* Projects Section */
  .projects-section {
    background-color: var(--bg-secondary);
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.75rem;
  }

  .project-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    overflow: hidden;
    transition: var(--transition);
    display: flex;
    flex-direction: column;
  }

  .project-card:hover {
    transform: translateY(-6px) scale(1.02);
    border-color: var(--accent);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.6), 0 0 18px rgba(255, 0, 0, 0.15);
  }

  .project-banner {
    height: 160px;
    background: linear-gradient(135deg, #1a1a1d 0%, #0d0d0f 100%);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    color: var(--accent);
    position: relative;
  }

  .project-body {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .project-body h3 {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 0.6rem;
  }

  .project-body p {
    color: var(--text-secondary);
    font-size: 0.95rem;
    margin-bottom: 1.25rem;
    flex: 1;
  }

  .tech-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }

  .tech-tag {
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.25rem 0.7rem;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
  }

  .project-links {
    display: flex;
    gap: 1rem;
    border-top: 1px solid var(--border-color);
    padding-top: 1rem;
  }

  .project-link {
    font-size: 0.9rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--text-secondary);
    transition: var(--transition);
  }

  .project-link:hover {
    color: var(--accent);
  }

  /* About Section */
  .about-grid {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .about-text h3 {
    font-size: 1.75rem;
    margin-bottom: 1rem;
  }

  .about-text p {
    color: var(--text-secondary);
    margin-bottom: 1.25rem;
    font-size: 1.05rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .stat-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    padding: 1.75rem 1.25rem;
    text-align: center;
    transition: var(--transition);
  }

  .stat-card:hover {
    transform: translateY(-5px) scale(1.03);
    border-color: var(--accent);
    box-shadow: 0 10px 25px rgba(255, 0, 0, 0.12);
  }

  .stat-card i {
    font-size: 1.8rem;
    color: var(--accent);
    margin-bottom: 0.75rem;
  }

  .stat-value {
    font-size: 2rem;
    font-weight: 900;
    margin-bottom: 0.25rem;
  }

  .stat-label {
    font-size: 0.9rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  /* Contact Section */
  .contact-section {
    background-color: var(--bg-secondary);
    border-top: 1px solid var(--border-color);
  }

  .contact-card {
    max-width: 680px;
    margin: 0 auto;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    padding: 2.5rem;
  }

  .form-group {
    margin-bottom: 1.4rem;
  }

  .form-group label {
    display: block;
    font-weight: 600;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
  }

  .form-control {
    width: 100%;
    padding: 0.85rem 1rem;
    background: var(--bg-primary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 1rem;
    font-family: inherit;
    transition: var(--transition);
  }

  .form-control:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(255, 0, 0, 0.2);
  }

  .form-control.error {
    border-color: #ff4d4f;
  }

  .error-text {
    color: #ff6b6b;
    font-size: 0.85rem;
    margin-top: 0.4rem;
    display: block;
  }

  .success-banner {
    background: rgba(34, 197, 94, 0.12);
    border: 1px solid rgba(34, 197, 94, 0.4);
    color: #86efac;
    padding: 1rem 1.25rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 500;
  }

  /* Footer */
  .footer {
    background: #050505;
    border-top: 1px solid var(--border-color);
    padding: 2.5rem 1.5rem;
    text-align: center;
  }

  .social-links {
    display: flex;
    justify-content: center;
    gap: 1.25rem;
    margin-bottom: 1.5rem;
  }

  .social-link {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    color: var(--text-secondary);
    transition: var(--transition);
  }

  .social-link:hover {
    color: var(--text-primary);
    background: var(--accent);
    border-color: var(--accent);
    transform: translateY(-4px) scale(1.1);
    box-shadow: 0 6px 16px var(--accent-glow);
  }

  .footer p {
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  /* Responsive */
  @media (max-width: 960px) {
    .projects-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .about-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 768px) {
    .hamburger {
      display: block;
    }

    .nav-links {
      position: fixed;
      top: 68px;
      left: 0;
      width: 100%;
      flex-direction: column;
      background: rgba(10, 10, 10, 0.96);
      backdrop-filter: blur(16px);
      padding: 2rem 1.5rem;
      gap: 1.5rem;
      border-bottom: 1px solid var(--border-color);
      transform: translateY(-120%);
      opacity: 0;
      pointer-events: none;
      transition: var(--transition);
    }

    .nav-links.open {
      transform: translateY(0);
      opacity: 1;
      pointer-events: auto;
    }

    .projects-grid {
      grid-template-columns: 1fr;
    }

    .contact-card {
      padding: 1.75rem 1.25rem;
    }
  }
`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Inject Font Awesome CDN safely in the single-file component
  useEffect(() => {
    const faId = 'font-awesome-cdn';
    if (!document.getElementById(faId)) {
      const link = document.createElement('link');
      link.id = faId;
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
      document.head.appendChild(link);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSubmitted(false);
      return;
    }
    setFormErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{styles}</style>

      {/* Navbar */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo" aria-label={`${CONFIG.devName} Home`}>
            <i className="fa-solid fa-code" aria-hidden="true"></i>
            <span>{CONFIG.devName}</span>
          </a>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true"></i>
          </button>

          <nav aria-label="Main navigation">
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <li><a href="#home" onClick={closeMenu}>Home</a></li>
              <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
              <li><a href="#about" onClick={closeMenu}>About</a></li>
              <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fa-solid fa-terminal" aria-hidden="true"></i>
              <span>{CONFIG.role}</span>
            </div>
            <h1>
              Hi, I'm <span>{CONFIG.devName}</span>
            </h1>
            <p>{CONFIG.tagline}</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <i className="fa-solid fa-rocket" aria-hidden="true"></i>
                View Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                Hire Me
              </a>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="projects-section">
          <div className="container">
            <div className="section-header">
              <h2>Featured <span>Projects</span></h2>
              <p>Mere kuch latest web applications aur open-source projects.</p>
            </div>

            <div className="projects-grid">
              {CONFIG.projects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-banner">
                    <i className={project.icon} aria-hidden="true"></i>
                  </div>
                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-stack">
                      {project.tech.map((item) => (
                        <span key={item} className="tech-tag">{item}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <i className="fa-brands fa-github" aria-hidden="true"></i>
                        Source Code
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About & Developer Stats Section */}
        <section id="about">
          <div className="container">
            <div className="section-header">
              <h2>About <span>Me</span></h2>
              <p>Passionate developer jo scalable aur user-friendly digital products banane mein believe karta hai.</p>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <h3>Turning Ideas Into Fast Code</h3>
                <p>
                  Mujhe modern JavaScript frameworks, REST APIs, aur clean UI/UX design par kaam karna pasand hai.
                  Main React, Node.js, aur cloud technologies ke saath high-performance web apps build karta hoon.
                </p>
                <p>
                  Chahe koi startup MVP ho ya complex full-stack dashboard, mera focus hamesha maintainable code
                  aur smooth user experience par rehta hai.
                </p>
                <a href="#contact" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                  <i className="fa-solid fa-handshake" aria-hidden="true"></i>
                  Let's Collaborate
                </a>
              </div>

              <div className="stats-grid">
                {CONFIG.stats.map((stat) => (
                  <div key={stat.label} className="stat-card">
                    <i className={stat.icon} aria-hidden="true"></i>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="section-header">
              <h2>Get In <span>Touch</span></h2>
              <p>Freelance project, job opportunity.</p>
            </div>

            <div className="contact-card">
              {submitted && (
                <div className="success-banner" role="status" aria-live="polite">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  <span>Message sent successfully! Thanks for reaching out—I'll get back to you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form-control ${formErrors.name ? 'error' : ''}`}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.name)}
                    aria-describedby={formErrors.name ? 'name-error' : undefined}
                  />
                  {formErrors.name && (
                    <span id="name-error" className="error-text">{formErrors.name}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${formErrors.email ? 'error' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.email)}
                    aria-describedby={formErrors.email ? 'email-error' : undefined}
                  />
                  {formErrors.email && (
                    <span id="email-error" className="error-text">{formErrors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control ${formErrors.message ? 'error' : ''}`}
                    placeholder="Tell me about your project or question..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.message)}
                    aria-describedby={formErrors.message ? 'message-error' : undefined}
                  ></textarea>
                  {formErrors.message && (
                    <span id="message-error" className="error-text">{formErrors.message}</span>
                  )}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="social-links" aria-label="Social media links">
            {CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={social.name}
              >
                <i className={social.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
          <p>&copy; {new Date().getFullYear()} {CONFIG.devName}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
