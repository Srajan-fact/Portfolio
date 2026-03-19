import './CTAButton.css';

export default function CTAButton({ children, href = '#', variant = 'primary', onClick }) {
  const Tag = href && !onClick ? 'a' : 'button';
  return (
    <Tag
      className={`cta-btn cta-btn--${variant}`}
      href={Tag === 'a' ? href : undefined}
      onClick={onClick}
      target={Tag === 'a' ? '_blank' : undefined}
      rel={Tag === 'a' ? 'noopener noreferrer' : undefined}
    >
      <span className="cta-btn__text">{children}</span>
      <span className="cta-btn__glow" />
    </Tag>
  );
}
