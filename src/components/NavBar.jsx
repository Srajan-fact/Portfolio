import { useState, useEffect, useRef } from 'react';
import './NavBar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4' },
  { label: 'About', href: '#about', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { label: 'Projects', href: '#projects', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
  { label: 'Skills', href: '#skills', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
  { label: 'Contact', href: '#contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

export default function NavBar() {
  const [active, setActive] = useState('#hero');
  const observerRef = useRef(null);

  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(s => observerRef.current.observe(s));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActive(href);
    }
  };

  return (
    <nav className="navbar-pill" role="navigation" aria-label="Main navigation">
      <div className="navbar-pill__inner">
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className={`navbar-pill__link ${active === l.href ? 'navbar-pill__link--active' : ''}`}
            onClick={(e) => handleClick(e, l.href)}
            title={l.label}
          >
            <svg
              className="navbar-pill__icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={l.icon} />
            </svg>
            <span className="navbar-pill__label">{l.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
