import { useState, useEffect } from 'react';
import CTAButton from '../CTAButton';
import './HeroSection.css';

const ROLES = [
  'App Developer',
  'Problem Solver',
  'Web Enthusiast',
  'Vibe Coder',
];

function TypingText() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ROLES[roleIdx];
    let timeout;

    if (!deleting && charIdx < currentWord.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 100);
    } else if (!deleting && charIdx === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 50);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <span className="hero__typing">
      {ROLES[roleIdx].slice(0, charIdx)}
      <span className="hero__cursor">|</span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        {/* Left column — text */}
        <div className="hero__text animate-fade-up">
          <span className="hero__badge">👋 Hello, I'm</span>
          <h1 className="hero__title">Srajan</h1>
          <p className="hero__role-line">
            I'm a <TypingText />
          </p>
          <p className="hero__subtitle">
            Software Developer &amp; Computer Science Student crafting
            elegant solutions with <strong>Java</strong>, <strong>Python</strong> &amp; <strong>Modern Web Technologies</strong>.
          </p>
          <div className="hero__cta-group">
            <CTAButton href="#projects">View Projects</CTAButton>
            <CTAButton href="#contact" variant="outline">Get in Touch</CTAButton>
          </div>
        </div>

        {/* Right column — Profile picture */}
        <div className="hero__visual animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div className="hero__profile-wrapper">
            <img
              src="/assets/profile.jpg"
              alt="Srajan"
              className="hero__profile-img"
            />
            <div className="hero__profile-ring" />
            <div className="hero__profile-glow" />
          </div>
        </div>
      </div>
    </section>
  );
}
