import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="container">

      {/* ====== HERO SECTION ====== */}
      <div className="top-bar">
        <a href="#mentorship" className="mentorship-link">
          Mentorship
        </a>
        <button className="say-hello-btn">Say Hello</button>
      </div>

      <section className="hero-section">
        <h1 className="main-title">
          Designer, Frontend Developer & Mentor
        </h1>
        <p className="description">
          I design and code beautifully simple things, and I love what I do.
        </p>
        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
          alt="Avatar"
          className="avatar"
        />
      </section>

      {/* ====== INTRO SECTION ====== */}
      <section className="intro-section">
        <h2>Hi, I’m Jeeva. Nice to meet you.</h2>
        <p>
          Since beginning my journey as a freelance designer 12 years ago,
          I've done remote work for agencies, consulted for startups, and
          collaborated with talented people to create digital products for
          both business and consumer use. I'm quietly confident, naturally
          curious, and perpetually working on improving my chops.
        </p>
      </section>

      {/* ====== SKILLS SECTION ====== */}
      <section className="skills-section">
        <div className="skill-card">
          <div className="icon-circle">📐</div>
          <h3>Designer</h3>
        </div>
        <div className="skill-card">
          <div className="icon-circle">💻</div>
          <h3>Frontend Developer</h3>
        </div>
        <div className="skill-card">
          <div className="icon-circle">📖</div>
          <h3>Mentor</h3>
        </div>
      </section>

      {/* ====== START A PROJECT SECTION ====== */}
      <section className="project-section">
        <div className="project-text">
          <h2>Start a project</h2>
          <p>
            Interested in working together? We should queue up a time to chat.
            I’ll buy the coffee.
          </p>
        </div>
        <div className="project-btn">
          <button>
            ✌ Let’s do this
          </button>
        </div>
      </section>

      {/* ====== FOOTER SECTION ====== */}
      <footer className="footer">
        <div className="footer-logo">
          <p className="logo-circle">Ⓜ</p>
          <p>Living, learning, & leveling up one day at a time.</p>
        </div>
        <div className="footer-icons">
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
            🐦
          </a>
          <a href="https://dribbble.com/" target="_blank" rel="noopener noreferrer">
            🏀
          </a>
          <a
            href="https://www.linkedin.com/in/jeeva-k-s-a5aabb344/"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼
          </a>
          <a href="https://www.indiehackers.com/" target="_blank" rel="noopener noreferrer">
            💡
          </a>
          <a href="https://www.producthunt.com/" target="_blank" rel="noopener noreferrer">
            🚀
          </a>
          <a href="mailto:youremail@example.com">
            ✉
          </a>
        </div>
      </footer>

    </div>
  );
}
