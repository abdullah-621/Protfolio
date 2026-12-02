import { motion } from 'motion/react';
import SectionTitle from '../components/SectionTitle';
import { profileData } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="01. About"
          title="Academic Profile & Research Direction"
          subtitle="Building a rigorous foundation in machine learning, computer vision, and natural language processing toward graduate AI research."
        />

        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
        >
          <div className="about-prose">
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-panel" aria-label="Academic Summary">
            <h3 className="about-panel-title">Profile Snapshot</h3>
            <ul className="about-fact-list">
              {profileData.quickFacts.map((fact) => (
                <li key={fact.label} className="about-fact-item">
                  <span className="about-fact-key">{fact.label}</span>
                  <span className="about-fact-val tabular-nums">{fact.value}</span>
                </li>
              ))}
            </ul>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
