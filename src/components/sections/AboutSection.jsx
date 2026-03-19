import FeatureCard from '../FeatureCard';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="about__header animate-fade-up">
        <span className="section-tag">About Me</span>
        <h2 className="section-title">
          Building digital experiences with <span className="gradient-text">passion & precision</span>
        </h2>
        <p className="section-desc">
          Computer Science student with a passion for software development, problem-solving,
          and creating efficient real-world applications. I love turning complex problems into
          simple, beautiful, and intuitive solutions.
        </p>
      </div>

      <div className="about__cards">
        <FeatureCard
          icon="⚡"
          title="Full-Stack Development"
          description="Building end-to-end applications from database design to interactive frontends."
          delay={100}
        />
        <FeatureCard
          icon="🧠"
          title="Problem Solving"
          description="Competitive programming mindset — data structures, algorithms, and clean logic."
          delay={200}
        />
        <FeatureCard
          icon="🎨"
          title="UI / UX Design"
          description="Crafting polished interfaces with attention to typography, colour and motion."
          delay={300}
        />
      </div>
    </section>
  );
}
