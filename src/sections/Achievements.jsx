import { motion } from 'motion/react';
import SectionTitle from '../components/SectionTitle';
import { achievementsData } from '../data/achievements';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionTitle
          kicker="06. Achievements & Extracurriculars"
          title="Honors, Participation & Athletics"
          subtitle="Academic milestones, program participation, cricket and football activities, and awards managed in src/data/achievements.js."
        />

        <div className="achievements-grid">
          {achievementsData.map((item, idx) => (
            <motion.article
              key={item.id}
              className="achievement-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <div className="card-visual-frame">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div className="achievement-body">
                <div className="meta-inline">
                  <span className="meta-inline-highlight">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.date}</span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {item.organization}
                </p>
                <p className="achievement-desc">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
