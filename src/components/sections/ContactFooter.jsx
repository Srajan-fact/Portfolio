import CTAButton from '../CTAButton';
import './ContactFooter.css';

export default function ContactFooter() {
  return (
    <>
      {/* Contact CTA */}
      <section id="contact" className="contact">
        <div className="contact__glow" />
        <div className="contact__content animate-fade-up">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">
            Let's build something <span className="gradient-text">amazing</span> together
          </h2>
          <p className="section-desc" style={{ textAlign: 'center' }}>
            I'm always open to discussing new projects, creative ideas,
            or opportunities to be part of your vision.
          </p>
          <div className="contact__actions">
            <CTAButton href="mailto:srajansrivastava21@gmail.com">
              ✉ Say Hello
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__links">
            <a href="https://github.com/Srajan-fact" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/srajan-srivastava21" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:srajansrivastava21@gmail.com">
              Email
            </a>
          </div>
          <p className="footer__copy">
            © {new Date().getFullYear()} Srajan Srivastava. Crafted with ☕ &amp; code.
          </p>
        </div>
      </footer>
    </>
  );
}
