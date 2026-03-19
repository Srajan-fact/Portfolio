import skills from '../../data/skills.json';
import './SkillsSection.css';

const CATEGORY_LABELS = {
  language: 'Languages',
  frontend: 'Frontend',
  database: 'Database',
  tool: 'Tools',
};

export default function SkillsSection() {
  const grouped = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="skills">
      <div className="skills__header animate-fade-up">
        <span className="section-tag">Skills</span>
        <h2 className="section-title">My <span className="gradient-text">tech stack</span></h2>
      </div>

      <div className="skills__groups">
        {Object.entries(grouped).map(([cat, items], gi) => (
          <div key={cat} className="skills__group animate-fade-up" style={{ animationDelay: `${gi * 120}ms` }}>
            <h3 className="skills__group-label">{CATEGORY_LABELS[cat] || cat}</h3>
            <div className="skills__bars">
              {items.map((s) => (
                <div key={s.name} className="skill-bar">
                  <div className="skill-bar__header">
                    <span className="skill-bar__name">{s.name}</span>
                    <span className="skill-bar__pct">{s.level}%</span>
                  </div>
                  <div className="skill-bar__track">
                    <div
                      className="skill-bar__fill"
                      style={{ '--fill-width': `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
